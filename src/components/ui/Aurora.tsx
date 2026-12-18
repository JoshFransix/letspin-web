export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-drift absolute -top-1/3 left-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(255_79_216/0.22),transparent_62%)]" />
      <div className="animate-drift absolute top-[20%] right-[-25%] h-[65vmax] w-[65vmax] rounded-full bg-[radial-gradient(circle,rgb(255_176_32/0.14),transparent_60%)] [animation-delay:-8s]" />
      <div className="animate-drift absolute bottom-[-35%] left-[20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(62_200_255/0.12),transparent_60%)] [animation-delay:-15s]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.025)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.025)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] bg-[size:56px_56px]" />
    </div>
  )
}
