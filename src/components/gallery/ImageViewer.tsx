import type { MouseEventHandler } from 'react'

import { ImageContainer } from '@/components/ui/ImageContainer'
import type { GalleryImage } from '@/types/gallery'

type ImageViewerProps = {
  image: GalleryImage
  onClick?: MouseEventHandler<HTMLButtonElement>
}

function withWidth(url: string, width: number) {
  return `${url}${url.includes('?') ? '&' : '?'}w=${width}`
}

export function ImageViewer({ image, onClick }: ImageViewerProps) {
  const srcSet = [480, 768, 1024, 1400]
    .map((width) => `${withWidth(image.url, width)} ${width}w`)
    .join(', ')

  return (
    <button className="w-full text-left" type="button" onClick={onClick}>
      <ImageContainer alt={image.titulo} className="aspect-[4/3]" src={image.thumbnail} />
      <picture>
        <source sizes="(max-width: 768px) 100vw, 50vw" srcSet={srcSet} />
        <img
          alt={image.titulo}
          className="hidden"
          loading="lazy"
          src={image.url}
        />
      </picture>
    </button>
  )
}
