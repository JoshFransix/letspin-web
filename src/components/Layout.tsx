import { AnimatePresence, motion } from 'motion/react'
import { NavLink, useLocation, useOutlet } from 'react-router'
import { AccountMenu } from './AccountMenu'
import { ClaimBanner } from './ClaimBanner'
import { Logo } from './Logo'
import { Aurora } from './ui/Aurora'
import { LiveDot } from './ui/LiveDot'

const NAV = [
  { to: '/', label: 'Play' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/fairness', label: 'Fairness' },
]

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Aurora />
      <header className="sticky top-0 z-30 border-b border-transparent backdrop-blur-xl [background:linear-gradient(to_bottom,rgb(10_8_18/0.85),rgb(10_8_18/0.5))]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className="text-muted relative rounded-full px-3.5 py-1.5 text-sm transition hover:text-white aria-[current=page]:text-white"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/[0.08]"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-4">
            <span className="hidden sm:inline-flex">
              <LiveDot />
            </span>
            <AccountMenu />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-28 sm:px-6 md:pb-16">
        <ClaimBanner />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="glass bg-ink-raised/70 fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-2xl p-1.5 md:hidden">
        {NAV.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className="text-muted relative flex-1 rounded-xl py-2.5 text-center text-sm aria-[current=page]:text-white"
          >
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-xl bg-white/[0.08]" />}
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <footer className="text-muted mx-auto hidden w-full max-w-6xl items-center justify-between px-6 pb-8 text-xs md:flex">
        <span>Runs on Sepolia testnet. No real money involved.</span>
        <a href="https://joshfransix.work" className="transition hover:text-white" target="_blank" rel="noreferrer">
          Built by Josh Fransix
        </a>
      </footer>
    </div>
  )
}
