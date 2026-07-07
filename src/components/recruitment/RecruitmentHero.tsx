import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { ImageContainer } from '@/components/ui/ImageContainer'

type RecruitmentHeroProps = {
  title: string
  description: string
  image: string
  buttonLabel: string
  buttonLink: string
}

export function RecruitmentHero({
  title,
  description,
  image,
  buttonLabel,
  buttonLink,
}: RecruitmentHeroProps) {
  return (
    <section className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[1.1fr_1fr] md:items-center md:p-6">
      <div>
        <h1 className="text-hero font-extrabold text-[var(--text-strong)]">{title}</h1>
        <p className="mt-3 text-sm text-[var(--muted)] md:text-base">{description}</p>
        <Link className="mt-4 inline-flex" to={buttonLink}>
          <Button>{buttonLabel}</Button>
        </Link>
      </div>

      <ImageContainer alt={title} className="h-56" src={image} />
    </section>
  )
}
