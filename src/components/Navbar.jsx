import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS, NAV_CTA } from '../content/site'

const isActive = (pathname, href) => pathname === href || pathname.startsWith(`${href}/`)

/* Desktop dropdown: opens on hover or click, closes on outside click, Escape
   or navigation. */
function NavGroup({ link, pathname }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const active = link.children.some((c) => isActive(pathname, c.href))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 py-2 text-[14px] font-medium transition-colors hover:text-vivid ${
          active ? 'text-vivid' : 'text-ink-2'
        }`}
      >
        {link.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full w-[280px] -translate-x-1/2 pt-2"
          >
            <div className="rounded-xl bg-paper p-2 shadow-[0_24px_50px_-20px_rgba(15,14,26,0.35)] ring-1 ring-rule">
              {link.children.map((c) => (
                <Link
                  key={c.href}
                  to={c.href}
                  aria-current={isActive(pathname, c.href) ? 'page' : undefined}
                  className="block rounded-lg px-4 py-3 transition-colors hover:bg-vivid-wash"
                >
                  <span
                    className={`block text-[14px] font-semibold ${
                      isActive(pathname, c.href) ? 'text-vivid' : 'text-ink'
                    }`}
                  >
                    {c.label}
                  </span>
                  {c.note && <span className="mt-0.5 block text-[12.5px] text-ink-3">{c.note}</span>}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md transition-shadow duration-200 ${
        scrolled || open ? 'border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-8 px-6 lg:px-10">
        <Link to="/" aria-label="Orbitaly home" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((l) => {
            if (l.children) return <NavGroup key={l.label} link={l} pathname={pathname} />
            const active = isActive(pathname, l.href)
            return (
              <Link
                key={l.label}
                to={l.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[14px] font-medium transition-colors hover:text-vivid ${
                  active ? 'text-vivid' : 'text-ink-2'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={NAV_CTA.href}
            className="hidden rounded-lg bg-vivid px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-vivid-deep sm:block"
          >
            {NAV_CTA.label}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-sm text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-rule bg-paper lg:hidden"
          >
            <div className="max-h-[calc(100dvh-72px)] overflow-y-auto px-6 py-3">
              {NAV_LINKS.map((l) =>
                l.children ? (
                  <div key={l.label} className="border-b border-rule-2 py-3.5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                      {l.label}
                    </p>
                    {l.children.map((c) => (
                      <Link
                        key={c.href}
                        to={c.href}
                        onClick={() => setOpen(false)}
                        className="mt-1 block py-2 pl-3 text-[15px] font-medium text-ink"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={l.label}
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-rule-2 py-3.5 text-[15px] font-medium text-ink"
                  >
                    {l.label}
                  </Link>
                ),
              )}
              <Link
                to={NAV_CTA.href}
                onClick={() => setOpen(false)}
                className="mt-4 mb-2 block rounded-lg bg-vivid px-5 py-3.5 text-center text-[15px] font-semibold text-white"
              >
                {NAV_CTA.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
