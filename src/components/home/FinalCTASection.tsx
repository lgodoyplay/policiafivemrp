import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { FinalCtaContent } from '@/types/cms'

type FinalCTASectionProps = {
  content: FinalCtaContent
}

export function FinalCTASection({ content }: FinalCTASectionProps) {
  if (!content.active) return null

  return (
    <Card className="overflow-hidden" title={content.title} variant="dashboard">
      <div className="grid gap-4 md:grid-cols-[1fr_1.1fr] md:items-center">
        <img
          alt={content.title}
          className="h-52 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
          loading="lazy"
          src={content.image}
        />

        <div>
          <p className="text-sm text-[var(--muted)] md:text-base">{content.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {content.buttons.map((button, index) => (
              <Link key={`${button.link}-${index}`} to={button.link}>
                <Button variant={index === 0 ? 'primary' : 'outline'}>{button.label}</Button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
