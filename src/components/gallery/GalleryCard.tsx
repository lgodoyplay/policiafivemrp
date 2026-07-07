import { motion } from 'framer-motion'

import { Badge } from '@/components/ui/Badge'
import type { GalleryImage } from '@/types/gallery'
import { ImageViewer } from '@/components/gallery/ImageViewer'

type GalleryCardProps = {
  image: GalleryImage
  onOpen: () => void
}

export function GalleryCard({ image, onOpen }: GalleryCardProps) {
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-2"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.24 }}
      whileHover={{ y: -2 }}
    >
      <ImageViewer image={image} onClick={onOpen} />
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--text-strong)]">{image.titulo}</h3>
        {image.destaque ? <Badge>Destaque</Badge> : null}
      </div>
      <p className="text-sm text-[var(--muted)]">{image.descricao}</p>
    </motion.article>
  )
}
