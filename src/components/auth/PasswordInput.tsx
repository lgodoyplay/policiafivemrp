import { useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'

import { Button } from '@/components/ui/button'

type PasswordInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function PasswordInput({ label, error, id, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const fieldId = id ?? props.name

  return (
    <label className="grid gap-1.5 text-sm" htmlFor={fieldId}>
      <span className="font-medium text-[var(--text-strong)]">{label}</span>
      <div className="relative">
        <input
          id={fieldId}
          aria-invalid={error ? 'true' : 'false'}
          className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 pr-12 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
          type={visible ? 'text' : 'password'}
          {...props}
        />
        <Button
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          className="absolute right-1 top-1"
          size="sm"
          type="button"
          variant="ghost"
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </Button>
      </div>
      {error ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
    </label>
  )
}
