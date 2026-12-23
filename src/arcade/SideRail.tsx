import { Icon } from './Icon'
import { useNav, type NavItem } from './nav'

export function SideRail({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { games, links, socials } = useNav()

  return (
    <nav aria-label="Arcade" className="font-pixel flex flex-col gap-2 select-none">
      <RailTile icon="back" flip={!open} label={open ? 'Close' : 'Menu'} open={open} onClick={onToggle} />
      <Group items={games} open={open} />
      <Group items={links} open={open} />
      <Group items={socials} open={open} />
    </nav>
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

// Every tile shares one width so the rail slides open as a single block instead of each row resizing on its own.
function RailTile({ icon, label, code, locked, active, flip, open, onClick }: RailTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={open ? undefined : label}
      aria-label={label}
      className={`flex h-11 items-center gap-3 overflow-hidden border-2 px-2.25 text-left text-[13px] font-bold uppercase transition-[width,background-color] duration-200 ease-out ${
        open ? 'w-58' : 'w-11'
      } ${active ? 'border-mint bg-mint/25 text-white' : 'border-mint/80 text-mint bg-[#071a10]/90 hover:bg-[#0b3d24]'} ${
        locked ? 'text-mint/45' : ''
      }`}
    >
      <span className="grid size-5.5 shrink-0 place-items-center">
        {code ? (
          <span className="border-[1.5px] border-current px-0.5 text-[8px] leading-3.25 whitespace-nowrap">{code}</span>
        ) : (
          <Icon name={icon} size={22} flip={flip} />
        )}
      </span>
      <span
        aria-hidden
        className={`flex items-center gap-2 whitespace-nowrap transition-opacity ${open ? 'opacity-100 delay-100 duration-150' : 'opacity-0 duration-75'}`}
      >
        {label}
        {locked && <Icon name="lock" size={12} />}
      </span>
    </button>
  )
}
