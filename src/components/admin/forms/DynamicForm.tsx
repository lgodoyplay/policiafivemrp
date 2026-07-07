import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { buildFormSchema } from '@/components/admin/forms/FormValidator'
import { FileUploader } from '@/components/admin/upload/FileUploader'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/textarea'
import type { FormField, UploadFile } from '@/types/admin'

type DynamicFormProps = {
  fields: FormField[]
  submitLabel?: string
  onSubmit: (values: Record<string, unknown>) => Promise<void> | void
}

export function DynamicForm({ fields, submitLabel = 'Salvar', onSubmit }: DynamicFormProps) {
  const schema = buildFormSchema(fields)

  const defaultValues = Object.fromEntries(
    fields.map((field) => [field.id, field.valor ?? (field.tipo === 'checkbox' ? false : '')]),
  )

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(async (values) => onSubmit(values))}>
      {fields.map((field) => {
        const error = errors[field.id]?.message

        switch (field.tipo) {
          case 'textarea':
            return <Textarea key={field.id} error={typeof error === 'string' ? error : undefined} label={field.label} placeholder={field.placeholder} {...register(field.id)} />
          case 'select':
            return (
              <Select
                key={field.id}
                error={typeof error === 'string' ? error : undefined}
                label={field.label}
                options={field.options ?? []}
                {...register(field.id)}
              />
            )
          case 'checkbox':
            return (
              <Controller
                key={field.id}
                control={control}
                name={field.id}
                render={({ field: controllerField }) => (
                  <Checkbox
                    checked={Boolean(controllerField.value)}
                    error={typeof error === 'string' ? error : undefined}
                    label={field.label}
                    onChange={(event) => controllerField.onChange(event.target.checked)}
                  />
                )}
              />
            )
          case 'file':
            return (
              <Controller
                key={field.id}
                control={control}
                name={field.id}
                render={({ field: controllerField }) => (
                  <div className="grid gap-2">
                    <span className="text-sm font-medium text-[var(--text-strong)]">{field.label}</span>
                    <FileUploader
                      accept={field.accept}
                      multiple={field.multiple}
                      onChange={(files: UploadFile[]) => controllerField.onChange(files)}
                    />
                    {typeof error === 'string' ? <span className="text-caption text-[var(--danger)]">{error}</span> : null}
                  </div>
                )}
              />
            )
          default:
            return (
              <Input
                key={field.id}
                error={typeof error === 'string' ? error : undefined}
                label={field.label}
                placeholder={field.placeholder}
                type={field.tipo === 'number' ? 'number' : field.tipo === 'date' ? 'date' : 'text'}
                {...register(field.id)}
              />
            )
        }
      })}

      <div>
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Salvando...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
