import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/institutional/SectionHeader'
import { ImageBanner } from '@/components/institutional/ImageBanner'

type InstitutionalCTAProps = {
  title: string
  description: string
  image: string
  buttons: Array<{ label: string; link: string }>
}

export function InstitutionalCTA({ title, description, image, buttons }: InstitutionalCTAProps) {
  return (
    <section className="grid gap-4">
      <SectionHeader title={title} subtitle={description} />
      <div className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[1.2fr_1fr] md:items-center md:p-6">
        <ImageBanner alt={title} className="h-48" src={image} />
        <div className="flex flex-wrap gap-2">
          {buttons.map((button, index) => (
            <Link key={`${button.link}-${index}`} to={button.link}>
              <Button variant={index === 0 ? 'primary' : 'outline'}>{button.label}</Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
