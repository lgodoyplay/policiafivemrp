import { StatusBadge } from '@/components/ui/StatusBadge'
import type { CandidateStatusType } from '@/types/recruitment'

type CandidateStatusProps = {
  status: CandidateStatusType
}

const labels: Record<CandidateStatusType, string> = {
  inscricao_enviada: 'Inscricao enviada',
  em_analise: 'Em analise',
  entrevista_agendada: 'Entrevista agendada',
  avaliacao_pendente: 'Avaliacao pendente',
  aprovado: 'Aprovado',
  reprovado: 'Reprovado',
  finalizado: 'Finalizado',
}

const statusMap: Record<CandidateStatusType, 'ativo' | 'pendente' | 'aprovado' | 'negado' | 'inativo'> = {
  inscricao_enviada: 'ativo',
  em_analise: 'pendente',
  entrevista_agendada: 'pendente',
  avaliacao_pendente: 'pendente',
  aprovado: 'aprovado',
  reprovado: 'negado',
  finalizado: 'inativo',
}

export function CandidateStatus({ status }: CandidateStatusProps) {
  return <StatusBadge status={statusMap[status]}>{labels[status]}</StatusBadge>
}
