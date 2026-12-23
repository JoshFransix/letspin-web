import { motion } from 'motion/react'
import { Icon } from './Icon'
import { useNav, type NavItem } from './nav'

export function MenuScreen({ onPick }: { onPick: () => void }) {
  const { games, links, socials } = useNav()

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="screen-scroll absolute inset-0 z-20 bg-[#05030b]/95 p-3"
    >
      <div className="border-mint/80 border-2">
        <Row item={{ key: 'games', icon: 'games', label: 'Games', run: () => {} }} heading />
        {games.map((item) => (
          <Row key={item.key} item={item} onPick={onPick} />
        ))}
      </div>
      <div className="mt-2 space-y-1">
        {links.map((item) => (
          <div key={item.key} className="border-mint/80 border-2">
            <Row item={item} onPick={onPick} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {socials.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-label={item.label}
            onClick={item.run}
            className="border-mint/80 text-mint grid size-10 place-items-center border-2 hover:bg-[#0b3d24] hover:text-white"
          >
            <Icon name={item.icon} size={20} />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function Row({ item, onPick, heading = false }: { item: NavItem; onPick?: () => void; heading?: boolean }) {
  return (
    <button
      type="button"
      disabled={heading}
      onClick={() => {
        item.run()
        onPick?.()
      }}
      className={`flex w-full items-center gap-3 px-2 py-1.5 text-left text-[14px] font-bold uppercase transition-colors ${
        heading ? 'bg-[#0b3d24] text-white' : item.locked ? 'text-mint/40 hover:bg-white/5' : 'text-mint hover:bg-[#0b3d24]'
      }`}
    >
      <span className="border-mint/60 grid size-7 place-items-center border-r-2 pr-2">
        {item.code ? <span className="text-[9px] leading-none whitespace-nowrap">{item.code}</span> : <Icon name={item.icon} size={20} />}
      </span>
      <span className="flex-1">{item.label}</span>
      {item.locked && <Icon name="lock" size={14} />}
    </button>
  )
}
