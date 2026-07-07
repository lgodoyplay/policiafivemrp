export type EffectiveStatus = 'ativo' | 'afastado' | 'treinamento' | 'inativo'

export type Rank = {
  id: string
  nome: string
  descricao: string
  nivel: number
  icone?: string
  ordem: number
  permissoes: string[]
  ativo: boolean
}

export type Department = {
  id: string
  nome: string
  descricao: string
  ativo: boolean
}

export type Division = {
  id: string
  departmentId: string
  nome: string
  descricao: string
  ativo: boolean
}

export type Unit = {
  id: string
  divisionId: string
  nome: string
  descricao: string
  ativo: boolean
}

export type Promotion = {
  id: string
  memberId: string
  cargoAnteriorId: string
  novoCargoId: string
  data: string
  responsavel: string
  motivo: string
}

export type Evaluation = {
  id: string
  memberId: string
  nota: number
  categoria: string
  observacao: string
  data: string
  avaliador: string
}

export type Warning = {
  id: string
  memberId: string
  tipo: string
  descricao: string
  responsavel: string
  data: string
  anexos: string[]
}

export type Recognition = {
  id: string
  memberId: string
  titulo: string
  descricao: string
  responsavel: string
  data: string
  anexo?: string
}

export type MemberHistory = {
  id: string
  memberId: string
  tipo: 'entrada' | 'alteracao' | 'promocao' | 'advertencia' | 'curso' | 'reconhecimento'
  titulo: string
  descricao: string
  data: string
}

export type MemberDocument = {
  id: string
  memberId: string
  nome: string
  tipo: 'carteira' | 'certificado' | 'relatorio' | 'arquivo'
  url: string
}

export type Member = {
  id: string
  nomeCompleto: string
  foto?: string
  email: string
  telefone: string
  dataNascimento: string
  dataEntrada: string
  documentoInterno: string
  observacoes?: string
  matricula: string
  rankId: string
  departmentId: string
  divisionId?: string
  unitId?: string
  status: EffectiveStatus
  camposAdicionais?: Record<string, string>
}

export type EffectiveStructure = {
  ranks: Rank[]
  departments: Department[]
  divisions: Division[]
  units: Unit[]
}

export type EffectiveDashboardMetrics = {
  totalIntegrantes: number
  ativos: number
  afastados: number
  novosMembros: number
  promocoesRecentes: number
}

export type MemberFormConfig = {
  prefixoMatricula: string
  anoBase: string
  sequenciaAtual: number
  formato: string
  camposAdicionais: Array<{
    id: string
    label: string
    placeholder?: string
    obrigatorio?: boolean
  }>
}
