import type { GalleryImage } from '@/types/gallery'

import { GalleryCard } from '@/components/gallery/GalleryCard'

type GalleryGridProps = {
  images: GalleryImage[]
  onOpenImage: (index: number) => void
}

export function GalleryGrid({ images, onOpenImage }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <GalleryCard key={image.id} image={image} onOpen={() => onOpenImage(index)} />
      ))}
    </div>
  )
}
