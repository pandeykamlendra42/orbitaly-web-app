import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Users, School, GraduationCap, BookOpen, UserCheck, Landmark } from 'lucide-react'
import { Reveal } from '../components/ui'
import { Container } from '../components/kit'
import { TRACTION } from '../content/home'

const ICONS = {
  students: Users,
  colleges: GraduationCap,
  schools: School,
  coaching: BookOpen,
  counsellors: UserCheck,
  disbursed: Landmark,
}

const format = (n, decimals = 0) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Counts from 0 to `value` once, the first time it scrolls into view. */
function CountUp({ value, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setShown(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref}>
      {/* Screen readers get the final figure, not every intermediate frame. */}
      <span className="sr-only">
        {prefix}
        {format(value, decimals)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {format(shown, decimals)}
        {suffix}
      </span>
    </span>
  )
}

/**
 * Reach in numbers. Renders nothing until TRACTION has real figures and an
 * as-of date — see the rules on TRACTION in content/home.js.
 */
export default function Traction() {
  const stats = TRACTION.stats.filter((s) => typeof s.value === 'number')
  if (!stats.length || !TRACTION.asOf) return null

  const cols =
    stats.length >= 6
      ? 'lg:grid-cols-6'
      : stats.length === 5
        ? 'lg:grid-cols-5'
        : stats.length === 4
          ? 'lg:grid-cols-4'
          : 'lg:grid-cols-3'

  return (
    <section aria-labelledby="traction-title" className="bg-paper pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-vivid to-brand-deep p-6 shadow-[0_30px_60px_-35px_rgba(29,67,216,0.7)] sm:p-10">
            <h2
              id="traction-title"
              className="text-center font-display text-[1.5rem] font-bold tracking-[-0.025em] text-white sm:text-[1.9rem]"
            >
              {TRACTION.title}
            </h2>
            <ul
              className={`mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 ${cols} [&>*:last-child:nth-child(odd)]:col-span-2 sm:[&>*:last-child:nth-child(odd)]:col-span-1`}
            >
              {stats.map((s) => {
                const Icon = ICONS[s.id]
                return (
                  <li key={s.id} className="flex flex-col items-center text-center">
                    {Icon && (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/12">
                        <Icon className="h-5 w-5 text-white" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    )}
                    <p className="mt-4 font-display text-[1.9rem] font-bold tracking-[-0.03em] text-white tabular-nums sm:text-[2.3rem]">
                      <CountUp
                        value={s.value}
                        decimals={s.decimals}
                        prefix={s.prefix}
                        suffix={s.suffix}
                      />
                    </p>
                    <p className="mt-1 max-w-[18ch] text-[13.5px] leading-[1.35] text-white/75">
                      {s.label}
                    </p>
                  </li>
                )
              })}
            </ul>
            <p className="mt-8 text-center text-[12.5px] text-white/60">
              As of {TRACTION.asOf}.{TRACTION.note && ` ${TRACTION.note}`}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
