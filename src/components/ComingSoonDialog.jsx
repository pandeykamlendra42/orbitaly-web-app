import { useEffect, useRef } from 'react'
import { X, Wrench, Sparkles, Rocket } from 'lucide-react'
import { Button } from './kit'

/* The pillar's icon as a planet, with the build crew in orbit around it.
   Keyframes live in index.css, where the reduced-motion rule stills them. */
function OrbitIcon({ icon: Icon }) {
  const badge =
    'flex h-9 w-9 items-center justify-center rounded-full bg-paper text-vivid shadow-[0_6px_16px_-6px_rgba(13,42,142,0.5)] ring-1 ring-vivid/15'
  return (
    <div aria-hidden="true" className="relative mx-auto h-[184px] w-[184px]">
      <span className="absolute inset-[44px] animate-[soon-pulse_2.8s_ease-out_infinite] rounded-full bg-vivid/20" />

      <div className="absolute inset-[18px] animate-[soon-orbit_14s_linear_infinite] rounded-full border border-dashed border-vivid/35">
        <span className="absolute -top-[18px] left-1/2 -ml-[18px]">
          <span className={`${badge} animate-[soon-orbit_14s_linear_infinite_reverse]`}>
            <Wrench className="h-4 w-4 animate-[soon-tinker_1.6s_ease-in-out_infinite]" />
          </span>
        </span>
        <span className="absolute bottom-[8px] left-[8px]">
          <span className={`${badge} animate-[soon-orbit_14s_linear_infinite_reverse]`}>
            <Sparkles className="h-4 w-4" />
          </span>
        </span>
        <span className="absolute bottom-[8px] right-[8px]">
          <span className={`${badge} animate-[soon-orbit_14s_linear_infinite_reverse]`}>
            <Rocket className="h-4 w-4" />
          </span>
        </span>
      </div>

      <div className="absolute inset-[56px] flex animate-[soon-float_3.2s_ease-in-out_infinite] items-center justify-center rounded-full bg-gradient-to-br from-brand-bright to-vivid text-white shadow-[0_16px_30px_-12px_rgba(13,42,142,0.7)]">
        <Icon className="h-8 w-8" strokeWidth={1.7} />
      </div>
    </div>
  )
}

/**
 * "Coming soon" for a product that isn't live yet. Uses the native modal
 * dialog, so focus trapping, Escape and returning focus come from the browser.
 */
export default function ComingSoonDialog({ open, onClose, icon, title, body }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = ref.current
    const root = document.documentElement
    const previous = root.style.overflow
    dialog.showModal()
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // The content fills the dialog, so a click on the element itself is the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="soon-title"
      aria-describedby="soon-body"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[460px] overflow-y-auto rounded-3xl bg-paper p-0 text-ink shadow-[0_40px_80px_-30px_rgba(15,14,26,0.6)] backdrop:bg-brand-deep/60 backdrop:backdrop-blur-sm open:animate-[soon-in_0.25s_ease-out]"
    >
      <div className="relative bg-gradient-to-b from-vivid-wash to-paper to-60% px-6 pb-7 pt-9 text-center sm:px-9 sm:pb-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-paper hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>

        <OrbitIcon icon={icon} />

        <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.2em] text-vivid">
          Coming soon
        </p>
        <h2
          id="soon-title"
          className="mt-2 text-balance font-display text-[1.65rem] font-bold leading-[1.15] tracking-[-0.03em]"
        >
          {title}
        </h2>
        <p id="soon-body" className="mt-3 text-pretty text-[15px] leading-[1.6] text-ink-2">
          {body}
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={onClose} arrow={false}>
            Keep exploring
          </Button>
          <Button to="/plan-and-fund" variant="secondary">
            See Plan &amp; Fund
          </Button>
        </div>
      </div>
    </dialog>
  )
}
