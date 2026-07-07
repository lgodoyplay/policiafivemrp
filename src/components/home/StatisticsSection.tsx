import { motion } from 'framer-motion'

import { Card } from '@/components/ui/card'
import { AppIcon, hoverLift } from '@/design-system'
import type { StatisticItem } from '@/types/cms'

type StatisticsSectionProps = {
  items: StatisticItem[]
}

export function StatisticsSection({ items }: StatisticsSectionProps) {
  const activeItems = items.filter((item) => item.active).sort((a, b) => a.order - b.order)

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {activeItems.map((item) => (
        <motion.div key={item.id} {...hoverLift}>
          <Card
            description={item.title}
            icon={<AppIcon name={item.icon} />}
            title={item.value}
            variant="statistic"
          />
        </motion.div>
      ))}
    </section>
  )
}
