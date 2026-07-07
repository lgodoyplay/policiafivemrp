import type { TextareaHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
  error?: string
}

export function Textarea({ className, label, error, id, ...props }: TextareaProps) {
  const fieldId = id ?? props.name

  return (
    <label className="grid gap-1.5 text-sm" htmlFor={fieldId}>
      {label ? <span className="font-medium text-[var(--text-strong)]">{label}</span> : null}
      <textarea
        id={fieldId}
        aria-invalid={error ? 'true' : 'false'}
        className={cn(
          'min-h-28 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-60',
          error && 'border-[var(--danger)]',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
    </label>
  )
}
