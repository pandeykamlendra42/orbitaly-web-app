import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container, Button, Chip, Headline, SmartLink } from '../components/kit'
import { HOME_HERO, HERO_CARDS } from '../content/pages'
import { photo } from '../lib/photos'

const ROTATE_MS = 5000

// Positions in the fanned stack: the active card in front, its neighbours
// tucked behind either side, the rest hidden at the back.
const SLOTS = {
  0: { x: '0%', rotate: -2, scale: 1, zIndex: 3, opacity: 1 },
  1: { x: '24%', rotate: 5, scale: 0.84, zIndex: 2, opacity: 1 },
  [-1]: { x: '-24%', rotate: -7, scale: 0.84, zIndex: 2, opacity: 1 },
  hidden: { x: '0%', rotate: 0, scale: 0.78, zIndex: 1, opacity: 0 },
}

function CardStack() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = HERO_CARDS.length

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % n), ROTATE_MS)
    return () => clearInterval(t)
  }, [reduce, paused, n])

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px] short:max-w-[min(560px,calc((100vh-250px)/0.85))]">
        {HERO_CARDS.map((j, i) => {
          let d = (i - active + n) % n
          if (d > n / 2) d -= n
          const slot = SLOTS[d] ?? SLOTS.hidden
          const front = d === 0
          return (
            <motion.div
              key={j.id}
              className="absolute inset-x-[12%] inset-y-0"
              initial={false}
              animate={slot}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.21, 0.65, 0.36, 1] }}
              style={{ zIndex: slot.zIndex }}
              aria-hidden={!front}
            >
              <SmartLink
                to={j.to}
                tabIndex={front ? 0 : -1}
                className="group relative block h-full overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_40px_80px_-40px_rgba(15,14,26,0.6)] ring-4 ring-paper"
              >
                <img
                  src={photo(j.photo)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/40 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <Chip icon={j.icon} className="bg-paper shadow-sm">
                      {j.tag}
                    </Chip>
                  </div>
                  <div className={front ? '' : 'opacity-0'}>
                    <p className="font-display text-[1.6rem] font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-[2rem] short:text-[clamp(1.4rem,3.6vh,1.9rem)]">
                      {j.heroTitle}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <p className="text-[15px] text-white/85">{j.heroSub}</p>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-vivid transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </SmartLink>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 flex justify-center gap-2 short:mt-4" role="tablist" aria-label="Journey stages">
        {HERO_CARDS.map((j, i) => (
          <button
            key={j.id}
            role="tab"
            aria-selected={i === active}
            aria-label={j.tag}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${
              i === active ? 'w-7 bg-vivid' : 'w-2 bg-rule hover:bg-ink-3'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function HomeHero() {
  const h = HOME_HERO
  return (
    <section className="overflow-hidden bg-gradient-to-b from-vivid-wash/50 to-paper">
      <Container className="grid items-center gap-x-12 gap-y-14 pb-16 pt-28 lg:grid-cols-[1fr_1.05fr] lg:pb-20 lg:pt-32 short:pb-10 short:pt-[calc(72px+3.5vh)]">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-vivid">
            {h.eyebrow}
          </p>
          <Headline
            lead={h.lead}
            accent={h.accent}
            className="mt-6 max-w-[17ch] text-[2.5rem] sm:text-[3.3rem] lg:text-[3.6rem] short:mt-4 short:text-[clamp(2.3rem,6.6vh,3.3rem)]"
          />
          <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6] text-ink-2 short:mt-4 short:text-[16.5px]">{h.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3 short:mt-6">
            {h.ctas.map((c, i) => (
              <Button key={c.label} to={c.to} variant={i === 0 ? 'primary' : 'secondary'}>
                {c.label}
              </Button>
            ))}
          </div>
          <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink-2 short:mt-5">
            {h.tagline}
          </p>
        </div>

        <CardStack />
      </Container>
    </section>
  )
}
