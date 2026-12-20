import { useAppKit } from '@reown/appkit/react'
import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { useLocation, useNavigate, useOutlet } from 'react-router'
import { art } from '../scene/art'
import { ArcadeScene } from '../scene/ArcadeScene'
import type { CabinetButton } from '../scene/Cabinet'
import { MenuScreen } from './MenuScreen'
import { SideRail } from './SideRail'
import { UpMenu } from './UpMenu'

export function ArcadeShell() {
  const outlet = useOutlet()
  const location = useLocation()
  const navigate = useNavigate()
  const { open } = useAppKit()
  const [menuAt, setMenuAt] = useState<string | null>(null)
  const menuOpen = menuAt === location.key

  function press(button: CabinetButton) {
    if (button === 'menu') setMenuAt(menuOpen ? null : location.key)
    if (button === 'wallet') void open()
    if (button === 'faq') navigate('/fairness')
  }

  return (
    <ArcadeScene
      onButton={press}
      aside={<SideRail />}
      screen={
        <div className="font-pixel relative size-full overflow-hidden text-white">
          <img src={art.screenInterior} alt="" className="pixelated absolute inset-0 size-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
          <div className="relative flex size-full flex-col p-3">
            <UpMenu />
            <div key={location.pathname} className="crt-in relative mt-3 min-h-0 flex-1 origin-center">
              {outlet}
            </div>
          </div>
          <AnimatePresence>{menuOpen && <MenuScreen onPick={() => setMenuAt(null)} />}</AnimatePresence>
        </div>
      }
    />
  )
}
