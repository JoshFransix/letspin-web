import { motion } from 'motion/react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { useLobby } from '../../hooks/queries'
import { eth } from '../../lib/format'
import { ARENA_ART, preload } from '../../scene/art'
import { PixelButton, ScreenTitle } from '../ui'
import { chance } from './format'

export function ChooseSize() {
  const navigate = useNavigate()
  const { data: lobby, isPending, isError } = useLobby()

  useEffect(() => preload(ARENA_ART), [])

  return (
    <div className="flex h-full flex-col">
      <ScreenTitle>
        Choose your
        <br />
        game size:
      </ScreenTitle>

      <div className="screen-scroll mt-3 min-h-0 flex-1 space-y-2.5 px-1 pb-1">
        {isError && <p className="text-pink text-center text-[13px]">Can't reach the game server. Retrying.</p>}
        {isPending
          ? Array.from({ length: 4 }, (_, i) => <div key={i} className="bg-mint/10 h-[52px] animate-pulse" />)
          : lobby?.slots.map((slot, i) => {
              const seated = slot.room?.playerCount ?? 0
              return (
                <motion.div
                  key={slot.size}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <PixelButton className="w-full justify-between" onClick={() => navigate(`/play/${slot.size}`)}>
                    <span>{slot.size} players</span>
                    <span className="text-[13px] text-white/80">{eth(slot.betAmount)} ETH</span>
                  </PixelButton>
                  <p className="text-mint/80 mt-1 flex justify-between px-1 text-[12px] uppercase">
                    <span>Winning chance: {chance(slot.size)}</span>
                    <span className={seated > 0 ? 'text-amber' : ''}>
                      {seated}/{slot.size} seated
                    </span>
                  </p>
                </motion.div>
              )
            })}
      </div>

      <Link to="/" className="text-mint/70 mt-2 self-center text-[13px] uppercase hover:text-white">
        Back to games
      </Link>
    </div>
  )
}
