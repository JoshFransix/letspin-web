import { motion } from 'motion/react'
import { useState } from 'react'
import { Icon } from './Icon'
import { useNav, type NavItem } from './nav'

export function SideRail() {
  const [open, setOpen] = useState(false)
  const { games, links } = useNav()

  return (
    <motion.nav
      aria-label="Arcade"
      layout
      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
      className="font-pixel flex flex-col gap-2 select-none"
    >
      <RailTile icon="back" flip={!open} label={open ? 'Close' : 'Menu'} open={open} onClick={() => setOpen((value) => !value)} />
      <Group items={games} open={open} />
      <Group items={links} open={open} />
    </motion.nav>
  )
}

function Group({ items, open }: { items: NavItem[]; open: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      {items.map((item) => (
        <RailTile
          key={item.key}
          icon={item.icon}
          label={item.label}
          code={item.code}
          locked={item.locked}
          active={item.active}
          open={open}
          onClick={item.run}
        />
      ))}
    </div>
  )
}

interface RailTileProps {
  icon: NavItem['icon']
  label: string
  code?: string
  locked?: boolean
  active?: boolean
  flip?: boolean
  open: boolean
  onClick: () => void
}

function RailTile({ icon, label, code, locked, active, flip, open, onClick }: RailTileProps) {
  return (
    <motion.button
      layout
      type="button"
      onClick={onClick}
      title={open ? undefined : label}
      className={`group flex h-11 items-center gap-3 border-2 px-[9px] text-left text-[13px] font-bold uppercase transition-colors ${
        active ? 'border-mint bg-mint/25 text-white' : 'border-mint/80 text-mint bg-[#071a10]/90 hover:bg-[#0b3d24]'
      } ${locked ? 'text-mint/45' : ''}`}
    >
      <span className="relative grid size-[22px] place-items-center">
        {code ? (
          <span className="[border-width:1.5px] border-current px-[2px] text-[9px] leading-[14px]">{code}</span>
        ) : (
          <Icon name={icon} size={22} flip={flip} />
        )}
      </span>
      {open && (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 pr-2 whitespace-nowrap">
          {label}
          {locked && <Icon name="lock" size={12} />}
        </motion.span>
      )}
    </motion.button>
  )
}
