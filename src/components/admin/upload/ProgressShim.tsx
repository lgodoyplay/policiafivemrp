type ProgressProps = {
  value: number
}

export function Progress({ value }: ProgressProps) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-[var(--surface)]">
      <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}
