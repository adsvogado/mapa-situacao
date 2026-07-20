interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100)
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-[13px] tracking-[0.18em] uppercase text-muted">
          Pergunta {current} de {total}
        </span>
        <span className="text-[13px] text-muted tabular-nums">{pct}%</span>
      </div>
      <div
        className="h-[2px] w-full bg-surface overflow-hidden"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label="Progresso do mapa"
      >
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
