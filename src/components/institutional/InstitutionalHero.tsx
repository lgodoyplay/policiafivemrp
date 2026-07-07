import { motion } from 'framer-motion'

import { Breadcrumb } from '@/components/institutional/Breadcrumb'
import { ImageBanner } from '@/components/institutional/ImageBanner'
import type { InstitutionHero as InstitutionHeroContent } from '@/types/institution'

type InstitutionalHeroProps = {
  content: InstitutionHeroContent
}

export function InstitutionalHero({ content }: InstitutionalHeroProps) {
  if (!content.active) return null

  return (
    <section className="grid gap-4">
      <Breadcrumb items={content.breadcrumb} />
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <ImageBanner alt={content.title} className="h-56 md:h-72" src={content.backgroundImage} />
      </motion.div>
      <header className="grid gap-2">
        <h1 className="text-hero font-extrabold text-[var(--text-strong)]">{content.title}</h1>
        <p className="max-w-3xl text-sm text-[var(--muted)] md:text-base">{content.subtitle}</p>
      </header>
    </section>
  )
}
