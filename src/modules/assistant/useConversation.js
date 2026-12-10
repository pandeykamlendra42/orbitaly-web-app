import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError, assistantApi, clearSession, loadSession, saveSession } from './api'
import { MAX_STORED_MESSAGES, STORAGE_KEY } from './config'
import { greetingFor } from './greetings'
import { contactActions, scriptedReply } from './scripted'

let seq = 0
const localId = () => `local-${Date.now().toString(36)}-${(seq++).toString(36)}`

function load() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null')
    return Array.isArray(parsed?.messages) ? parsed : null
  } catch {
    return null
  }
}

function save(state) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, messages: state.messages.slice(-MAX_STORED_MESSAGES) }),
    )
  } catch {
    // Private mode or a full quota: the chat still works, it just won't survive a reload.
  }
}

/** A reply from the server, in the widget's message shape. */
function fromReply(reply) {
  return {
    id: reply.messageId || localId(),
    serverId: reply.messageId || null,
    role: 'assistant',
    text: reply.text || '',
    chips: reply.chips || [],
    actions: reply.actions || [],
    cards: reply.cards || [],
    mode: reply.mode,
  }
}

const localReply = (reply) => ({ id: localId(), role: 'assistant', mode: 'SCRIPTED', cards: [], ...reply })

const ERROR_TEXT = {
  NETWORK: "I couldn't reach Orbitaly just now. Please check your connection and try again.",
  ASSISTANT_DISABLED: "The assistant is taking a break right now. Our team can help:",
}

/**
 * One conversation per tab (PRD §7.2). Messages go to the `assistant` backend (Groq behind orbitaly-core);
 * when it answers in FALLBACK mode or can't be reached, the scripted engine from slice A1 answers instead, so
 * the widget always says something useful.
 */
export function useConversation() {
  const stored = useRef(load())
  const [messages, setMessages] = useState(() => stored.current?.messages ?? [])
  const [conversationId, setConversationId] = useState(() => stored.current?.conversationId ?? null)
  const [consent, setConsent] = useState(() => stored.current?.consent ?? null)
  const [session, setSession] = useState(() => loadSession())
  const [typing, setTyping] = useState(false)
  const busy = useRef(false)

  useEffect(() => save({ messages, conversationId, consent }), [messages, conversationId, consent])

  const push = useCallback((...items) => setMessages((m) => [...m, ...items]), [])

  const greet = useCallback((pathname) => {
    setMessages((m) => (m.length ? m : [localReply({ ...greetingFor(pathname), mode: 'GREETING' })]))
  }, [])

  const ensureConversation = useCallback(
    async (pathname) => {
      if (conversationId) return conversationId
      const started = await assistantApi.start(pathname)
      setConversationId(started.conversationId)
      setConsent(started.consent ?? null)
      return started.conversationId
    },
    [conversationId],
  )

  /** A 401 on a signed-in chat: the 15-minute session is over, so ask for a fresh OTP. */
  const sessionExpired = useCallback(() => {
    clearSession()
    setSession(null)
    push(
      localReply({
        text: 'For your security, please verify your mobile number again to continue.',
        cards: [{ type: 'SIGN_IN', data: {} }],
      }),
    )
  }, [push])

  const send = useCallback(
    async (text, pathname) => {
      const clean = text.trim()
      if (!clean || busy.current) return
      busy.current = true
      push({ id: localId(), role: 'user', text: clean })
      setTyping(true)
      try {
        let id = await ensureConversation(pathname)
        let reply
        try {
          reply = await assistantApi.send(id, clean, pathname)
        } catch (e) {
          if (e instanceof ApiError && e.code === 'CONVERSATION_NOT_FOUND') {
            setConversationId(null)
            const started = await assistantApi.start(pathname)
            id = started.conversationId
            setConversationId(id)
            reply = await assistantApi.send(id, clean, pathname)
          } else {
            throw e
          }
        }
        if (reply.mode === 'FALLBACK') {
          push(localReply(scriptedReply(clean)))
        } else {
          push(fromReply(reply))
        }
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) {
          sessionExpired()
        } else if (e instanceof ApiError && e.code === 'ASSISTANT_DISABLED') {
          push(localReply({ text: ERROR_TEXT.ASSISTANT_DISABLED, actions: contactActions() }))
        } else {
          // Unreachable or broken backend: the scripted replies still help.
          push(localReply(scriptedReply(clean)))
        }
      } finally {
        setTyping(false)
        busy.current = false
      }
    },
    [ensureConversation, push, sessionExpired],
  )

  /** A card's button: callback, draft, handoff, funding-gap edit. Errors show under the card. */
  const action = useCallback(
    async (kind, body) => {
      if (!conversationId) throw new ApiError(0, 'NO_CONVERSATION')
      setTyping(true)
      try {
        const reply = await assistantApi.action(conversationId, kind, body)
        push(fromReply(reply))
        return reply
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) sessionExpired()
        throw e
      } finally {
        setTyping(false)
      }
    },
    [conversationId, push, sessionExpired],
  )

  /** After OTP in the sign-in card: keep the session and link this chat, which replays the waiting request. */
  const completeSignIn = useCallback(
    async (auth, pathname) => {
      const saved = saveSession(auth)
      setSession(saved)
      setTyping(true)
      try {
        const id = await ensureConversation(pathname)
        const reply = await assistantApi.link(id)
        push(fromReply(reply))
      } finally {
        setTyping(false)
      }
    },
    [ensureConversation, push],
  )

  const feedback = useCallback(
    (message, rating) => {
      if (!conversationId || !message.serverId) return
      setMessages((m) => m.map((x) => (x.id === message.id ? { ...x, rating } : x)))
      assistantApi.feedback(conversationId, message.serverId, rating).catch(() => null)
    },
    [conversationId],
  )

  const track = useCallback((event) => assistantApi.event(event, conversationId), [conversationId])

  const reset = useCallback((pathname) => {
    busy.current = false
    setTyping(false)
    setConversationId(null)
    setMessages([localReply({ ...greetingFor(pathname), mode: 'GREETING' })])
  }, [])

  return { messages, typing, session, consent, greet, send, action, completeSignIn, feedback, track, reset }
}
