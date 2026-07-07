type ImageBannerProps = {
  src: string
  alt: string
  className?: string
}

export function ImageBanner({ src, alt, className }: ImageBannerProps) {
  return (
    <img
      alt={alt}
      className={`w-full rounded-[var(--radius-lg)] border border-[var(--border)] object-cover ${className ?? ''}`}
      loading="lazy"
      src={src}
    />
  )
}
