import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/Modal'
import type { GalleryImage } from '@/types/gallery'

type LightboxProps = {
  isOpen: boolean
  images: GalleryImage[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function Lightbox({ isOpen, images, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  const [zoom, setZoom] = useState(1)
  const image = images[currentIndex]

  useEffect(() => {
    if (!isOpen) return

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose, onNext, onPrev])

  const canNavigate = images.length > 1
  const title = useMemo(() => (image ? image.titulo : 'Visualizador de imagem'), [image])

  if (!image) return null

  return (
    <Modal description={image.descricao} isOpen={isOpen} title={title} onClose={onClose}>
      <motion.div
        animate={{ opacity: 1, scale: 1 }}
        className="grid gap-3"
        initial={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        <div className="overflow-auto rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)]">
          <img
            alt={image.titulo}
            className="mx-auto h-auto max-h-[60vh] w-auto object-contain transition-transform duration-200"
            src={image.url}
            style={{ transform: `scale(${zoom})` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button
              aria-label="Reduzir zoom"
              disabled={zoom <= 1}
              size="sm"
              variant="secondary"
              onClick={() => setZoom((prev) => Math.max(1, Number((prev - 0.2).toFixed(1))))}
            >
              <Minus className="size-4" />
            </Button>
            <Button
              aria-label="Aumentar zoom"
              disabled={zoom >= 2.4}
              size="sm"
              variant="secondary"
              onClick={() => setZoom((prev) => Math.min(2.4, Number((prev + 0.2).toFixed(1))))}
            >
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button disabled={!canNavigate} size="sm" variant="outline" onClick={onPrev}>
              Anterior
            </Button>
            <Button disabled={!canNavigate} size="sm" variant="outline" onClick={onNext}>
              Proxima
            </Button>
            <Button size="sm" variant="ghost" onClick={onClose}>
              <X className="size-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </Modal>
  )
}
