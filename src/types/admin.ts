import type { ReactNode } from 'react'

export type TableColumn<T extends Record<string, unknown>> = {
  key: keyof T | string
  header: string
  sortable?: boolean
  className?: string
  render?: (row: T) => ReactNode
}

export type FormFieldType = 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'file' | 'textarea'

export type FormFieldOption = {
  label: string
  value: string
}

export type FormField = {
  id: string
  tipo: FormFieldType
  label: string
  placeholder?: string
  obrigatorio?: boolean
  valor?: string | number | boolean | null
  descricao?: string
  options?: FormFieldOption[]
  accept?: string
  multiple?: boolean
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export type FilterOption = {
  id: string
  tipo: 'text' | 'select' | 'date' | 'status'
  label: string
  placeholder?: string
  options?: FormFieldOption[]
}

export type Permission = {
  id: string
  nome: string
  descricao?: string
}

export type AuditEntry = {
  id: string
  acao: string
  usuario: string
  data: string
  descricao: string
}

export type UploadFile = {
  id: string
  nome: string
  tipo: string
  tamanho: number
  progresso: number
  status: 'idle' | 'uploading' | 'success' | 'error'
  previewUrl?: string
}
