import { Card } from '@/components/ui/card'
import type { GalleryItem } from '@/types/cms'

type GallerySectionProps = {
  items: GalleryItem[]
}

export function GallerySection({ items }: GallerySectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4">
      <Card title="Galeria Institucional" variant="dashboard" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeItems.map((item) => (
          <Card key={item.id} description={item.description} title={item.title}>
            <img
              alt={item.title}
              className="mb-3 h-44 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
              loading="lazy"
              src={item.image}
            />
            <span className="text-caption uppercase text-[var(--muted)]">{item.category}</span>
          </Card>
        ))}
      </div>
    </section>
  )
}
