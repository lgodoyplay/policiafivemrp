import type { InputHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  helperText?: string
}

export function Input({ className, label, error, helperText, id, ...props }: InputProps) {
  const inputId = id ?? props.name

  return (
    <label className="grid gap-1.5 text-sm" htmlFor={inputId}>
      {label ? <span className="font-medium text-[var(--text-strong)]">{label}</span> : null}
      <input
        id={inputId}
        aria-invalid={error ? 'true' : 'false'}
        className={cn(
          'w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-60',
          error && 'border-[var(--danger)] focus:ring-[color-mix(in_oklab,var(--danger),transparent_78%)]',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
      {!error && helperText ? <span className="text-caption text-[var(--muted)]">{helperText}</span> : null}
    </label>
  )
}
