import { Link } from 'react-router'

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Let'spin home">
      <img src="/icon.svg" alt="" className="h-8 w-8 transition-transform duration-700 ease-liquid group-hover:rotate-[360deg]" />
      <span className="font-display text-xl font-bold tracking-tight">
        Let<span className="text-brand">'</span>spin
      </span>
    </Link>
  )
}
