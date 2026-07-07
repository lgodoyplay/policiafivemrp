import { useEffect, useState } from 'react'

import { DynamicForm } from '@/components/admin'
import { memberService } from '@/services/effective/memberService'
import type { FormField } from '@/types/admin'

type MemberFormProps = {
  onSubmit: (values: Record<string, unknown>) => Promise<void> | void
}

export function MemberForm({ onSubmit }: MemberFormProps) {
  const [fields, setFields] = useState<FormField[]>([])

  useEffect(() => {
    void memberService.getMemberFormFields().then(setFields)
  }, [])

  if (fields.length === 0) return null

  return <DynamicForm fields={fields} submitLabel="Cadastrar integrante" onSubmit={onSubmit} />
}
