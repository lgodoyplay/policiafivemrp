import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { RecruitmentContent } from '@/types/cms'

type RecruitmentSectionProps = {
  content: RecruitmentContent
}

export function RecruitmentSection({ content }: RecruitmentSectionProps) {
  if (!content.active) return null

  return (
    <Card className="overflow-hidden" title={content.title} variant="dashboard">
      <div className="grid gap-4 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <p className="text-sm text-[var(--muted)] md:text-base">{content.description}</p>
          <Link className="mt-4 inline-flex" to={content.button.link}>
            <Button>{content.button.label}</Button>
          </Link>
        </div>

        <img
          alt={content.title}
          className="h-52 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
          loading="lazy"
          src={content.image}
        />
      </div>
    </Card>
  )
}
