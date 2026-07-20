export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="w-full border-t border-surface/60 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-serif text-[16px] text-primary">
          Dra. Bruna Kusumoto
        </p>
        <p className="text-[13px] text-muted">
          {year} . Atendimento humanizado em direito de família
        </p>
      </div>
    </footer>
  )
}
