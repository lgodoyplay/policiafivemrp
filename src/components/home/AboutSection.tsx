import { motion } from 'framer-motion'

import { Card } from '@/components/ui/card'
import { AppIcon, hoverLift, slideUp } from '@/design-system'
import type { AboutContent } from '@/types/cms'

type AboutSectionProps = {
  content: AboutContent
}

export function AboutSection({ content }: AboutSectionProps) {
  if (!content.active) return null

  const cards = content.cards
    .filter((card) => card.active)
    .sort((a, b) => a.order - b.order)

  return (
    <motion.section className="grid gap-5" initial="hidden" variants={slideUp} whileInView="visible">
      <Card title={content.title} variant="dashboard">
        <div className="grid gap-5 md:grid-cols-2 md:items-center">
          <p className="text-sm text-[var(--muted)] md:text-base">{content.text}</p>
          <img
            alt={content.title}
            className="h-52 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
            loading="lazy"
            src={content.image}
          />
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <motion.div key={card.id} {...hoverLift}>
            <Card
              description={card.description}
              icon={<AppIcon name={card.icon} />}
              title={card.title}
              variant="glass"
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
