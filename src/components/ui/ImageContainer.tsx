import type { ImgHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type ImageContainerProps = ImgHTMLAttributes<HTMLImageElement>

export function ImageContainer({ className, alt, ...props }: ImageContainerProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)]">
      <img
        alt={alt}
        className={cn('h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]', className)}
        loading={props.loading ?? 'lazy'}
        {...props}
      />
    </div>
  )
}
