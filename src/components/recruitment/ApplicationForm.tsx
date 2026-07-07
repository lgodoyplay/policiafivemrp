import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { recruitmentService } from '@/services/cms/recruitmentService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { ApplicationField } from '@/types/recruitment'

type ApplicationFormProps = {
  fields: ApplicationField[]
  onSubmitted: () => void
}

function buildFieldSchema(field: ApplicationField) {
  if (field.type === 'email') {
    return field.required
      ? z.string().trim().email('Email invalido')
      : z.string().trim().email('Email invalido').optional().or(z.literal(''))
  }

  if (field.type === 'file') {
    const requiredSchema = z
      .custom<FileList>((value) => value instanceof FileList, 'Arquivo invalido')
      .refine((value) => value.length > 0, 'Arquivo obrigatorio')
      .refine(
        (value) =>
          !field.maxFileSizeMb ||
          value.length === 0 ||
          value[0].size <= field.maxFileSizeMb * 1024 * 1024,
        `Arquivo deve ter no maximo ${field.maxFileSizeMb ?? 5}MB`,
      )
      .refine(
        (value) =>
          !field.acceptedFileTypes?.length ||
          value.length === 0 ||
          field.acceptedFileTypes.includes(value[0].type),
        'Formato de arquivo nao permitido',
      )

    return field.required
      ? requiredSchema
      : z.custom<FileList>((value) => value === undefined || value instanceof FileList).optional()
  }

  const base = z.string().trim()
  return field.required ? base.min(1, 'Campo obrigatorio') : base.optional()
}

export function ApplicationForm({ fields, onSubmitted }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const activeFields = useMemo(
    () => fields.filter((field) => field.active).sort((a, b) => a.order - b.order),
    [fields],
  )

  const schema = useMemo(() => {
    const shape: Record<string, z.ZodTypeAny> = {}
    activeFields.forEach((field) => {
      shape[field.name] = buildFieldSchema(field)
    })

    return z.object(shape)
  }, [activeFields])

  type FormValues = z.infer<typeof schema>

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true)
    try {
      for (const field of activeFields) {
        if (field.type !== 'file') continue
        const fileList = values[field.name] as unknown as FileList | undefined
        if (fileList && fileList.length > 0) {
          await recruitmentService.uploadDocument(fileList[0])
        }
      }

      await recruitmentService.submitApplication(values as Record<string, unknown>)
      onSubmitted()
      reset()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      {activeFields.map((field) => {
        const error = errors[field.name]?.message as string | undefined

        if (field.type === 'textarea') {
          return (
            <Textarea
              key={field.id}
              error={error}
              label={field.label}
              placeholder={field.placeholder}
              {...register(field.name as keyof FormValues)}
            />
          )
        }

        if (field.type === 'file') {
          return (
            <Input
              key={field.id}
              error={error}
              label={field.label}
              type="file"
              {...register(field.name as keyof FormValues)}
            />
          )
        }

        return (
          <Input
            key={field.id}
            error={error}
            label={field.label}
            placeholder={field.placeholder}
            type={field.type}
            {...register(field.name as keyof FormValues)}
          />
        )
      })}

      <Button disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Enviando...' : 'Enviar inscricao'}
      </Button>
    </form>
  )
}
