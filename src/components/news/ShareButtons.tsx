import { Share2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

type ShareButtonsProps = {
  title: string
}

export function ShareButtons({ title }: ShareButtonsProps) {
  const href = typeof window !== 'undefined' ? window.location.href : ''

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(`${title} - ${href}`)
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const shareOnX = () => {
    const text = encodeURIComponent(title)
    const url = encodeURIComponent(href)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer')
  }

  const copyLink = async () => {
    if (!href || typeof navigator === 'undefined') return
    await navigator.clipboard.writeText(href)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button leftIcon={<Share2 className="size-4" />} size="sm" variant="secondary" onClick={copyLink}>
        Copiar link
      </Button>
      <Button size="sm" variant="outline" onClick={shareOnWhatsApp}>
        WhatsApp
      </Button>
      <Button size="sm" variant="outline" onClick={shareOnX}>
        X
      </Button>
    </div>
  )
}
