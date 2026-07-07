import { motion } from 'framer-motion'

import { Card } from '@/components/ui/card'
import type { TimelineItem } from '@/types/institution'

type TimelineCardProps = {
  item: TimelineItem
}

export function TimelineCard({ item }: TimelineCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}>
      <Card description={item.description} title={`${item.year} - ${item.title}`} variant="dashboard">
        <img
          alt={item.title}
          className="h-36 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
          loading="lazy"
          src={item.image}
        />
      </Card>
    </motion.div>
  )
}
