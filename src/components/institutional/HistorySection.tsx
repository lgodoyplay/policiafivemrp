import { ContentCard } from '@/components/institutional/ContentCard'
import { ImageBanner } from '@/components/institutional/ImageBanner'
import { SectionHeader } from '@/components/institutional/SectionHeader'

type HistorySectionProps = {
  title: string
  text: string
  image: string
}

export function HistorySection({ title, text, image }: HistorySectionProps) {
  return (
    <section className="grid gap-4">
      <SectionHeader title={title} />
      <ContentCard title={title}>
        <div className="grid gap-4 md:grid-cols-2 md:items-center">
          <p className="whitespace-pre-line text-sm text-[var(--muted)] md:text-base">{text}</p>
          <ImageBanner alt={title} className="h-56" src={image} />
        </div>
      </ContentCard>
    </section>
  )
}
