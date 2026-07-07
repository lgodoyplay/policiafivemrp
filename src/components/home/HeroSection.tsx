import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { fadeIn, slideUp } from '@/design-system'
import type { HeroContent } from '@/types/cms'

type HeroSectionProps = {
  content: HeroContent
}

export function HeroSection({ content }: HeroSectionProps) {
  if (!content.active) return null

  return (
    <motion.section animate="visible" className="relative overflow-hidden rounded-[var(--radius-lg)]" initial="hidden" variants={fadeIn}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${content.backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(4,9,18,0.9),rgba(9,24,48,0.75))]" />

      <motion.div
        className="relative z-10 grid gap-4 px-6 py-16 text-white md:px-10 md:py-20"
        variants={slideUp}
      >
        <p className="text-caption uppercase text-slate-300">{content.subtitle}</p>
        <h1 className="text-hero max-w-3xl font-extrabold">{content.title}</h1>
        <p className="max-w-2xl text-sm text-slate-200 md:text-base">{content.description}</p>

        <div className="mt-3 flex flex-wrap gap-3">
          <Link to={content.primaryButton.link}>
            <Button>{content.primaryButton.label}</Button>
          </Link>
          {content.secondaryButton ? (
            <Link to={content.secondaryButton.link}>
              <Button variant="outline">{content.secondaryButton.label}</Button>
            </Link>
          ) : null}
        </div>
      </motion.div>
    </motion.section>
  )
}
