import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type GalleryCTAProps = {
  title: string
  description: string
  buttonLabel: string
  buttonLink: string
}

export function GalleryCTA({ title, description, buttonLabel, buttonLink }: GalleryCTAProps) {
  return (
    <Card className="grid gap-3" variant="glass">
      <h2 className="text-subheading text-[var(--text-strong)]">{title}</h2>
      <p className="text-sm text-[var(--muted)]">{description}</p>
      <div>
        <Link to={buttonLink}>
          <Button variant="secondary">{buttonLabel}</Button>
        </Link>
      </div>
    </Card>
  )
}
