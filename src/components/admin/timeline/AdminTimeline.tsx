type TimelineItem = {
  id: string
  titulo: string
  descricao: string
  data: string
}

type AdminTimelineProps = {
  items: TimelineItem[]
}

export function AdminTimeline({ items }: AdminTimelineProps) {
  return (
    <ol className="grid gap-4">
      {items.map((item) => (
        <li key={item.id} className="relative rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 pl-8">
          <span className="absolute left-3 top-5 size-2 rounded-full bg-[var(--accent)]" />
          <h3 className="font-medium text-[var(--text-strong)]">{item.titulo}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{item.descricao}</p>
          <span className="mt-2 inline-block text-caption text-[var(--muted)]">{item.data}</span>
        </li>
      ))}
    </ol>
  )
}
