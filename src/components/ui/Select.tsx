import type { SelectHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

type Option = {
  label: string
  value: string
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  error?: string
  options: Option[]
}

export function Select({ className, label, error, options, id, ...props }: SelectProps) {
  const fieldId = id ?? props.name

  return (
    <label className="grid gap-1.5 text-sm" htmlFor={fieldId}>
      {label ? <span className="font-medium text-[var(--text-strong)]">{label}</span> : null}
      <select
        id={fieldId}
        aria-invalid={error ? 'true' : 'false'}
        className={cn(
          'h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-60',
          error && 'border-[var(--danger)]',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
    </label>
  )
}
