import { useAppKit } from '@reown/appkit/react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { useLocation, useOutlet, useRoutes } from 'react-router'
import { art } from '../scene/art'
import { ArcadeScene, useArcadeVariant } from '../scene/ArcadeScene'
import type { CabinetButton } from '../scene/Cabinet'
import { DesktopModal } from './DesktopModal'
import { unlockAudioOnGesture } from './fx'
import { MenuScreen } from './MenuScreen'
import { PanelModeProvider, usePanels } from './panel'
import { isPanelPath } from './paths'
import { SCREEN_ROUTES } from './routes'
import { SideRail } from './SideRail'
import { UpMenu } from './UpMenu'

// On desktop, panels (leaderboard, FAQ, nickname...) open as a modal over the scene while the cabinet keeps
// showing the screen they were opened from. On phones the cabinet screen is the only surface, so they render there.
export function ArcadeShell() {
  const outlet = useOutlet()
  const location = useLocation()
  const variant = useArcadeVariant()
  const desktop = variant === 'desktop'
  const { open } = useAppKit()
  const { openPanel, closePanel, background } = usePanels()
  const [railOpen, setRailOpen] = useState(false)
  const [menuAt, setMenuAt] = useState<string | null>(null)

  const panel = isPanelPath(location.pathname)
  const cabinetLocation = desktop && panel ? (background ?? '/') : location
  const screen = useRoutes(SCREEN_ROUTES, cabinetLocation)
  const screenKey = typeof cabinetLocation === 'string' ? cabinetLocation : cabinetLocation.pathname
  const menuOpen = !desktop && menuAt === location.key

  useEffect(unlockAudioOnGesture, [])

  useEffect(() => {
    if (!railOpen && !menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setRailOpen(false)
      setMenuAt(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [railOpen, menuOpen])

  function press(button: CabinetButton) {
    if (button === 'menu') {
      if (desktop) setRailOpen((value) => !value)
      else setMenuAt(menuOpen ? null : location.key)
    }
    if (button === 'wallet') void open()
    if (button === 'faq') openPanel('/faq')
  }

  return (
    <MotionConfig reducedMotion="user">
      <ArcadeScene
        onButton={press}
        aside={<SideRail open={railOpen} onToggle={() => setRailOpen((value) => !value)} />}
        screen={
          <div className="font-pixel relative size-full overflow-hidden text-white">
            <img src={art.screenInterior} alt="" className="pixelated absolute inset-0 size-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
            <div className="relative flex size-full flex-col p-3">
              <UpMenu />
              <div key={desktop ? screenKey : location.pathname} className="crt-in relative mt-3 min-h-0 flex-1 origin-center">
                {desktop ? screen : <PanelModeProvider value="cabinet">{outlet}</PanelModeProvider>}
              </div>
            </div>
            <AnimatePresence>{menuOpen && <MenuScreen onPick={() => setMenuAt(null)} />}</AnimatePresence>
          </div>
        }
      />
      <AnimatePresence>
        {desktop && panel && (
          <DesktopModal key="panel" onClose={closePanel}>
            <PanelModeProvider value="modal">{outlet}</PanelModeProvider>
          </DesktopModal>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
