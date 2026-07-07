import type { InputHTMLAttributes } from 'react'

type RadioProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function Radio({ label, error, id, ...props }: RadioProps) {
  const fieldId = id ?? props.name

  return (
    <label className="grid gap-1 text-sm" htmlFor={fieldId}>
      <span className="inline-flex items-center gap-2 text-[var(--text)]">
        <input
          id={fieldId}
          aria-invalid={error ? 'true' : 'false'}
          className="size-4 border border-[var(--border)] bg-[var(--surface)] accent-[var(--primary)]"
          type="radio"
          {...props}
        />
        {label}
      </span>
      {error ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
    </label>
  )
}
