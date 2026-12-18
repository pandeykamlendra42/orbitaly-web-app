import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, RotateCcw, SendHorizontal, ShieldCheck, ThumbsDown, ThumbsUp, X } from 'lucide-react'
import markUrl from '../../assets/orbitalyMark.svg'
import { useConversation } from './useConversation'
import { Card } from './Cards'

const MOBILE = '(max-width: 639px)'
const isMobile = () => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches

/**
 * The floating Orbitaly Assistant (PRD §7). Mounted once in App.jsx inside
 * MarketingChrome, so it rides along across pages and is hidden wherever the
 * marketing chrome is.
 */
export default function AssistantWidget() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const convo = useConversation()
  const { messages, typing, session, greet, reset, track } = convo
  const launcherRef = useRef(null)

  const openPanel = () => {
    greet(pathname)
    setOpen(true)
    track('assistant_opened')
  }

  // What cards need from the conversation; the current page rides along with every message.
  const ctx = {
    session,
    consent: convo.consent,
    send: (text) => convo.send(text, pathname),
    action: convo.action,
    completeSignIn: (auth) => convo.completeSignIn(auth, pathname),
    track,
  }

  const close = useCallback(() => {
    setOpen(false)
    // Give focus back to where it came from (PRD §7.3).
    requestAnimationFrame(() => launcherRef.current?.focus())
  }, [])

  // Full-screen on phones: stop the page scrolling underneath.
  useEffect(() => {
    if (!open || !isMobile()) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <Panel
            key="panel"
            messages={messages}
            typing={typing}
            session={session}
            ctx={ctx}
            onFeedback={convo.feedback}
            onReset={() => reset(pathname)}
            onClose={close}
          />
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={open ? close : openPanel}
        aria-label={open ? 'Close Orbitaly Assistant' : 'Ask Orbitaly'}
        aria-expanded={open}
        aria-controls="orbitaly-assistant"
        title={open ? undefined : 'Ask Orbitaly'}
        data-testid="assistant-launcher"
        className={`fixed right-4 bottom-4 z-40 h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_30px_-8px_rgba(13,42,142,0.6)] transition hover:bg-brand-deep sm:right-6 sm:bottom-6 ${
          open ? 'hidden sm:flex' : 'flex'
        }`}
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <MessageCircle className="h-6 w-6" aria-hidden />}
      </button>
    </MotionConfig>
  )
}

function Panel({ messages, typing, session, ctx, onFeedback, onReset, onClose }) {
  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const endRef = useRef(null)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, typing])

  // Esc closes; Tab stays inside the panel while it is open (PRD §7.3).
  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      onClose()
      return
    }
    if (e.key !== 'Tab') return
    const focusable = panelRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable?.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const submit = (text) => {
    if (!text.trim() || typing) return
    ctx.send(text)
    setDraft('')
    inputRef.current?.focus()
  }

  const last = messages[messages.length - 1]

  return (
    <motion.div
      ref={panelRef}
      id="orbitaly-assistant"
      role="dialog"
      aria-label="Orbitaly Assistant"
      aria-modal={isMobile() ? 'true' : 'false'}
      data-testid="assistant-panel"
      onKeyDown={onKeyDown}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] flex origin-bottom-right flex-col bg-paper sm:z-40 sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(600px,calc(100dvh-8rem))] sm:w-[380px] sm:overflow-hidden sm:rounded-2xl sm:border sm:border-rule sm:shadow-[0_24px_60px_-20px_rgba(15,14,26,0.35)]"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-rule bg-brand px-4 py-3 text-white">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
          <img src={markUrl} alt="" className="h-6 w-auto" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] leading-tight font-semibold">Orbi · Orbitaly guide</p>
          {session ? (
            <p className="flex items-center gap-1 text-xs text-white/80" data-testid="assistant-signed-in">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              Verified{session.maskedMobile ? ` · ${session.maskedMobile}` : ''}
            </p>
          ) : (
            <p className="text-xs text-white/70">Automated · may make mistakes</p>
          )}
        </div>
        <button
          type="button"
          onClick={onReset}
          aria-label="Start over"
          title="Start over"
          className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Messages */}
      <div
        className="flex-1 space-y-4 overflow-y-auto bg-paper-2 px-4 py-4"
        aria-live="polite"
        aria-relevant="additions"
        data-testid="assistant-messages"
      >
        {messages.map((m) => (
          <Message
            key={m.id}
            message={m}
            showChips={m === last && !typing}
            onChip={submit}
            ctx={ctx}
            onFeedback={onFeedback}
            onNavigate={() => isMobile() && onClose()}
          />
        ))}
        {typing && <Typing />}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <form
        className="border-t border-rule bg-paper px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault()
          submit(draft)
        }}
      >
        <div className="flex items-end gap-2 rounded-xl border border-rule bg-paper px-3 py-2 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
          <label htmlFor="assistant-input" className="sr-only">
            Type your question
          </label>
          <textarea
            id="assistant-input"
            ref={inputRef}
            rows={1}
            maxLength={500}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                submit(draft)
              }
            }}
            placeholder="Ask about Orbitaly…"
            data-testid="assistant-input"
            // The site-wide :focus-visible outline sits outside Tailwind's
            // layers, so a utility can't remove it; the field's border and
            // ring above are the focus indicator instead.
            style={{ outline: 'none' }}
            className="max-h-28 min-h-6 flex-1 resize-none bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3 focus-visible:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label="Send"
            data-testid="assistant-send"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-brand-deep disabled:bg-paper-3 disabled:text-ink-3"
          >
            <SendHorizontal className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] leading-snug text-ink-3">
          Please don't share OTPs, ID numbers or bank details here.{' '}
          <Link to="/privacy-policy" className="underline hover:text-ink-2">
            Privacy
          </Link>
        </p>
      </form>
    </motion.div>
  )
}

function Message({ message, showChips, onChip, ctx, onFeedback, onNavigate }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap text-white">
          {message.text}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-start gap-2" data-testid="assistant-reply">
      {message.text && (
        <div className="max-w-[92%] space-y-2 rounded-2xl rounded-bl-md border border-rule bg-paper px-3.5 py-2.5 text-[15px] leading-relaxed text-ink">
          <RichText text={message.text} />
        </div>
      )}

      {message.cards?.map((card, i) => (
        <div key={`${card.type}-${i}`} className="w-full max-w-[92%]">
          <Card card={card} ctx={ctx} />
        </div>
      ))}

      {message.mode === 'AI' && message.serverId && (
        <Feedback rating={message.rating} onRate={(r) => onFeedback(message, r)} />
      )}

      {message.actions?.length > 0 && (
        <div className="flex max-w-[92%] flex-wrap gap-2">
          {message.actions.map((a) => (
            <ActionLink key={a.href + a.label} action={a} onNavigate={onNavigate} />
          ))}
        </div>
      )}

      {showChips && message.chips?.length > 0 && (
        <div className="flex flex-wrap gap-2" data-testid="assistant-chips">
          {message.chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onChip(c)}
              className="rounded-full border border-brand/30 bg-vivid-wash px-3 py-1.5 text-[13px] font-medium text-brand transition hover:border-brand hover:bg-paper"
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Orbi writes web addresses as plain text (e.g. the app's). Punctuation after one is not part of it.
function linkify(text) {
  return text.split(/(https?:\/\/[^\s<>()]*[^\s<>().,!?;:'"।])/g).map((part, i) =>
    i % 2 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium break-words text-brand underline"
      >
        {part.replace(/^https?:\/\//, '')}
      </a>
    ) : (
      part
    ),
  )
}

// Paragraphs split by a blank line; consecutive "- " lines become a list.
function RichText({ text = '' }) {
  return text.split(/\n{2,}/).map((block, i) => {
    const lines = block.split('\n')
    if (lines.every((l) => l.startsWith('- '))) {
      return (
        <ul key={i} className="list-disc space-y-1 pl-5">
          {lines.map((l, j) => (
            <li key={j}>{linkify(l.slice(2))}</li>
          ))}
        </ul>
      )
    }
    return (
      <p key={i} className="whitespace-pre-wrap">
        {linkify(block)}
      </p>
    )
  })
}

function ActionLink({ action, onNavigate }) {
  const cls =
    'inline-flex items-center gap-1 rounded-lg border border-rule bg-paper px-3 py-1.5 text-[13px] font-semibold text-brand transition hover:border-brand'
  if (action.href.startsWith('/')) {
    return (
      <Link to={action.href} onClick={onNavigate} className={cls}>
        {action.label}
      </Link>
    )
  }
  const external = /^https?:/.test(action.href)
  return (
    <a
      href={action.href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {action.label}
      {external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />}
    </a>
  )
}

function Feedback({ rating, onRate }) {
  const btn = (value, Icon, labelText) => (
    <button
      type="button"
      onClick={() => onRate(value)}
      disabled={!!rating}
      aria-label={labelText}
      aria-pressed={rating === value}
      className={`rounded-md p-1 transition ${
        rating === value ? 'text-brand' : 'text-ink-3 hover:text-ink-2'
      } disabled:cursor-default`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
    </button>
  )
  return (
    <div className="-mt-1 flex items-center gap-0.5 pl-1" data-testid="assistant-feedback">
      {rating ? (
        <span className="text-[11.5px] text-ink-3">Thanks for the feedback</span>
      ) : (
        <>
          {btn(1, ThumbsUp, 'Helpful')}
          {btn(-1, ThumbsDown, 'Not helpful')}
        </>
      )}
    </div>
  )
}

function Typing() {
  return (
    <div className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md border border-rule bg-paper px-4 py-3" aria-label="Assistant is typing" role="status">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-ink-3"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}
