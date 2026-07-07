type AvatarProps = {
  src?: string
  alt: string
  fallback: string
  status?: 'online' | 'offline'
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
} as const

export function Avatar({ src, alt, fallback, status = 'offline', size = 'md' }: AvatarProps) {
  return (
    <span className="relative inline-flex">
      {src ? (
        <img
          alt={alt}
          className={`rounded-full border border-[var(--border)] object-cover ${sizes[size]}`}
          src={src}
        />
      ) : (
        <span
          aria-label={alt}
          className={`inline-flex items-center justify-center rounded-full bg-[var(--primary)] font-semibold text-white ${sizes[size]}`}
          role="img"
        >
          {fallback.slice(0, 2).toUpperCase()}
        </span>
      )}

      <span
        aria-label={status === 'online' ? 'Usuario online' : 'Usuario offline'}
        className={`absolute bottom-0 right-0 block size-2.5 rounded-full border border-[var(--surface)] ${
          status === 'online' ? 'bg-[var(--success)]' : 'bg-[var(--muted)]'
        }`}
      />
    </span>
  )
}
