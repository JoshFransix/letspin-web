import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { matchRoutes, useLocation, useNavigate, type Location } from 'react-router'
import { sfx } from './fx'
import { ScreenTitle } from './ui'

export const PANEL_PATHS = ['/nickname', '/leaderboard', '/players/:address', '/faq', '/claim']

export function isPanelPath(pathname: string) {
  return matchRoutes(
    PANEL_PATHS.map((path) => ({ path })),
    pathname,
  ) !== null
}

type PanelState = { background?: Location } | null

// Panels remember the screen they were opened over, so closing one (or a desktop modal) returns there.
export function usePanels() {
  const navigate = useNavigate()
  const location = useLocation()
  const background = (location.state as PanelState)?.background

  const openPanel = useCallback(
    (path: string) => {
      sfx.click()
      navigate(path, { state: { background: isPanelPath(location.pathname) ? background : location } })
    },
    [navigate, location, background],
  )

  const closePanel = useCallback(() => {
    navigate(background ? `${background.pathname}${background.search}` : '/')
  }, [navigate, background])

  return { openPanel, closePanel, background }
}

const PanelMode = createContext<'modal' | 'cabinet'>('cabinet')
export const PanelModeProvider = PanelMode.Provider

export function PanelLayout({ title, children }: { title: string; children: ReactNode }) {
  const mode = useContext(PanelMode)
  const { closePanel } = usePanels()

  if (mode === 'modal') {
    return (
      <div className="flex max-h-[inherit] min-h-0 flex-col">
        <header className="border-mint/40 flex items-center justify-between border-b-2 px-5 py-3">
          <h2 className="text-[20px] font-bold text-white uppercase">{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={closePanel}
            className="text-mint hover:text-pink border-2 border-current px-2 text-[16px] leading-6 font-bold transition-colors"
          >
            X
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <ScreenTitle>{title}</ScreenTitle>
      <div className="mt-2 min-h-0 flex-1 overflow-y-auto pr-1">{children}</div>
      <button type="button" onClick={closePanel} className="text-mint/70 mt-2 self-center text-[13px] uppercase hover:text-white">
        Back
      </button>
    </div>
  )
}
