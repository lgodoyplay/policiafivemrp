import { z } from 'zod'

import type { FormField } from '@/types/admin'

export function buildFormSchema(fields: FormField[]) {
  const shape = Object.fromEntries(
    fields.map((field) => {
      const requiredMessage = field.validation?.message ?? `${field.label} e obrigatorio.`

      switch (field.tipo) {
        case 'number': {
          let schema = z.coerce.number({ message: requiredMessage })
          if (typeof field.validation?.min === 'number') schema = schema.min(field.validation.min, requiredMessage)
          if (typeof field.validation?.max === 'number') schema = schema.max(field.validation.max, requiredMessage)
          return [field.id, field.obrigatorio ? schema : schema.optional()]
        }
        case 'checkbox': {
          const schema = z.boolean().default(false)
          return [field.id, field.obrigatorio ? schema.refine((value) => value, requiredMessage) : schema.optional()]
        }
        case 'file': {
          const schema = z.any()
          return [field.id, field.obrigatorio ? schema.refine(Boolean, requiredMessage) : schema.optional()]
        }
        default: {
          let schema = z.string().trim()
          if (field.obrigatorio) schema = schema.min(1, requiredMessage)
          if (typeof field.validation?.min === 'number') schema = schema.min(field.validation.min, requiredMessage)
          if (typeof field.validation?.max === 'number') schema = schema.max(field.validation.max, requiredMessage)
          if (field.validation?.pattern) schema = schema.regex(new RegExp(field.validation.pattern), requiredMessage)
          return [field.id, field.obrigatorio ? schema : schema.optional()]
        }
      }
    }),
  )

  return z.object(shape)
}
