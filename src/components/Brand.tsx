import { Link } from 'react-router-dom'

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 group"
      aria-label="Mapa da Situação - início"
    >
      <span
        aria-hidden
        className="inline-block w-2 h-2 rounded-full bg-accent group-hover:bg-primary transition-colors"
      />
      <span className="font-serif text-[18px] leading-none text-primary">
        Dra. Bruna Kusumoto
      </span>
    </Link>
  )
}

export function TopBar() {
  return (
    <header className="w-full border-b border-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <Brand />
        <span className="hidden sm:block text-[13px] text-muted tracking-tightish">
          Advocacia familiar
        </span>
      </div>
    </header>
  )
}
