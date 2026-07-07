import type { FormField } from '@/types/admin'
import type { Department, EffectiveDashboardMetrics, EffectiveStructure, Evaluation, Member, MemberDocument, MemberFormConfig, MemberHistory, Promotion, Rank, Recognition, Unit, Warning, Division } from '@/types/effective'

const ranksMock: Rank[] = [
  { id: 'rank-1', nome: 'Diretor', descricao: 'Responsavel pela direcao institucional.', nivel: 5, ordem: 1, permissoes: ['efetivo.visualizar', 'efetivo.editar'], ativo: true },
  { id: 'rank-2', nome: 'Supervisor', descricao: 'Coordena equipes e avaliacoes.', nivel: 4, ordem: 2, permissoes: ['efetivo.visualizar', 'efetivo.criar'], ativo: true },
  { id: 'rank-3', nome: 'Analista', descricao: 'Executa analises e acompanhamento.', nivel: 3, ordem: 3, permissoes: ['efetivo.visualizar'], ativo: true },
  { id: 'rank-4', nome: 'Operador', descricao: 'Atuacao operacional e suporte.', nivel: 2, ordem: 4, permissoes: ['efetivo.visualizar'], ativo: true },
]

const departmentsMock: Department[] = [
  { id: 'dep-1', nome: 'Comando Central', descricao: 'Coordenacao principal da instituicao.', ativo: true },
  { id: 'dep-2', nome: 'Inteligencia', descricao: 'Analise e investigacao institucional.', ativo: true },
  { id: 'dep-3', nome: 'Academia', descricao: 'Treinamento e desenvolvimento.', ativo: true },
]

const divisionsMock: Division[] = [
  { id: 'div-1', departmentId: 'dep-1', nome: 'Supervisao Operacional', descricao: 'Gestao de operacoes.', ativo: true },
  { id: 'div-2', departmentId: 'dep-2', nome: 'Analise Tatica', descricao: 'Analise de informacoes criticas.', ativo: true },
  { id: 'div-3', departmentId: 'dep-3', nome: 'Capacitacao', descricao: 'Programas de ensino.', ativo: true },
]

const unitsMock: Unit[] = [
  { id: 'unit-1', divisionId: 'div-1', nome: 'Unidade Alpha', descricao: 'Resposta rapida.', ativo: true },
  { id: 'unit-2', divisionId: 'div-2', nome: 'Unidade Sigma', descricao: 'Analise especializada.', ativo: true },
  { id: 'unit-3', divisionId: 'div-3', nome: 'Unidade Escola', descricao: 'Formacao e reciclagem.', ativo: true },
]

const membersMock: Member[] = [
  {
    id: 'member-1',
    nomeCompleto: 'Carlos Henrique Andrade',
    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    email: 'carlos.andrade@instituicao.gov',
    telefone: '(11) 91234-5678',
    dataNascimento: '1989-03-12',
    dataEntrada: '2021-02-10',
    documentoInterno: 'DOC-2021-0102',
    observacoes: 'Responsavel pela coordenacao de campo.',
    matricula: 'SIP-2026-0001',
    rankId: 'rank-2',
    departmentId: 'dep-1',
    divisionId: 'div-1',
    unitId: 'unit-1',
    status: 'ativo',
    camposAdicionais: { certificacao: 'Gestao Tatica' },
  },
  {
    id: 'member-2',
    nomeCompleto: 'Mariana Lopes Ferreira',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    email: 'mariana.ferreira@instituicao.gov',
    telefone: '(11) 99876-5432',
    dataNascimento: '1992-08-27',
    dataEntrada: '2022-05-16',
    documentoInterno: 'DOC-2022-0119',
    matricula: 'SIP-2026-0002',
    rankId: 'rank-3',
    departmentId: 'dep-2',
    divisionId: 'div-2',
    unitId: 'unit-2',
    status: 'treinamento',
  },
  {
    id: 'member-3',
    nomeCompleto: 'Rafael Augusto Mendes',
    foto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    email: 'rafael.mendes@instituicao.gov',
    telefone: '(21) 97777-1020',
    dataNascimento: '1987-11-03',
    dataEntrada: '2020-09-01',
    documentoInterno: 'DOC-2020-0022',
    observacoes: 'Historico de elogios e cursos concluidos.',
    matricula: 'SIP-2026-0003',
    rankId: 'rank-4',
    departmentId: 'dep-3',
    divisionId: 'div-3',
    unitId: 'unit-3',
    status: 'afastado',
  },
]

const promotionsMock: Promotion[] = [
  { id: 'promo-1', memberId: 'member-1', cargoAnteriorId: 'rank-3', novoCargoId: 'rank-2', data: '2025-12-10', responsavel: 'Diretoria Geral', motivo: 'Merito operacional e lideranca.' },
]

const evaluationsMock: Evaluation[] = [
  { id: 'eval-1', memberId: 'member-1', nota: 9.4, categoria: 'Lideranca', observacao: 'Excelente resposta em situacoes criticas.', data: '2026-05-22', avaliador: 'Diretor Operacional' },
  { id: 'eval-2', memberId: 'member-2', nota: 8.7, categoria: 'Analise', observacao: 'Bom desempenho em analise tatico-estrategica.', data: '2026-06-14', avaliador: 'Supervisor de Inteligencia' },
]

const warningsMock: Warning[] = [
  { id: 'warn-1', memberId: 'member-3', tipo: 'Advertencia administrativa', descricao: 'Atraso recorrente em relatorio semanal.', responsavel: 'Coordenacao Academica', data: '2026-03-10', anexos: ['warn-1-anexo.pdf'] },
]

const recognitionsMock: Recognition[] = [
  { id: 'rec-1', memberId: 'member-1', titulo: 'Reconhecimento de lideranca', descricao: 'Atuacao de destaque na reorganizacao operacional.', responsavel: 'Diretoria Geral', data: '2026-04-19' },
]

const historyMock: MemberHistory[] = [
  { id: 'hist-1', memberId: 'member-1', tipo: 'entrada', titulo: 'Ingresso institucional', descricao: 'Registro de entrada no sistema.', data: '2021-02-10' },
  { id: 'hist-2', memberId: 'member-1', tipo: 'promocao', titulo: 'Promocao para Supervisor', descricao: 'Promocao registrada por merito.', data: '2025-12-10' },
  { id: 'hist-3', memberId: 'member-1', tipo: 'reconhecimento', titulo: 'Reconhecimento institucional', descricao: 'Elogio formal adicionado ao perfil.', data: '2026-04-19' },
]

const documentsMock: MemberDocument[] = [
  { id: 'doc-1', memberId: 'member-1', nome: 'Carteira funcional', tipo: 'carteira', url: '#' },
  { id: 'doc-2', memberId: 'member-1', nome: 'Certificado tatico', tipo: 'certificado', url: '#' },
]

const formConfigMock: MemberFormConfig = {
  prefixoMatricula: 'SIP',
  anoBase: '2026',
  sequenciaAtual: 4,
  formato: '{prefixo}-{ano}-{sequencia}',
  camposAdicionais: [
    { id: 'certificacao', label: 'Certificacao principal', placeholder: 'Ex.: Gestao Tatica', obrigatorio: false },
    { id: 'grupoSanguineo', label: 'Grupo sanguineo', placeholder: 'Ex.: O+', obrigatorio: false },
  ],
}

function nextEnrollmentNumber() {
  const sequence = String(formConfigMock.sequenciaAtual).padStart(4, '0')
  return `${formConfigMock.prefixoMatricula}-${formConfigMock.anoBase}-${sequence}`
}

function getStructure(): EffectiveStructure {
  return {
    ranks: ranksMock.filter((item) => item.ativo).sort((a, b) => a.ordem - b.ordem),
    departments: departmentsMock.filter((item) => item.ativo),
    divisions: divisionsMock.filter((item) => item.ativo),
    units: unitsMock.filter((item) => item.ativo),
  }
}

function buildAdditionalFields(): FormField[] {
  return formConfigMock.camposAdicionais.map((field) => ({
    id: field.id,
    tipo: 'text',
    label: field.label,
    placeholder: field.placeholder,
    obrigatorio: field.obrigatorio,
  }))
}

export const memberService = {
  async listMembers() {
    return Promise.resolve(membersMock)
  },

  async getMemberById(id: string) {
    return Promise.resolve(membersMock.find((item) => item.id === id) ?? null)
  },

  async getMemberFormFields() {
    const structure = getStructure()
    return Promise.resolve<FormField[]>([
      { id: 'nomeCompleto', tipo: 'text', label: 'Nome completo', placeholder: 'Nome do integrante', obrigatorio: true },
      { id: 'foto', tipo: 'file', label: 'Foto', accept: 'image/*', obrigatorio: false },
      { id: 'email', tipo: 'text', label: 'Email', placeholder: 'email@instituicao.gov', obrigatorio: true, validation: { pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', message: 'Informe um email valido.' } },
      { id: 'telefone', tipo: 'text', label: 'Telefone', placeholder: '(00) 00000-0000', obrigatorio: true },
      { id: 'dataNascimento', tipo: 'date', label: 'Data nascimento', obrigatorio: true },
      { id: 'dataEntrada', tipo: 'date', label: 'Data entrada', obrigatorio: true },
      { id: 'documentoInterno', tipo: 'text', label: 'Documento interno', placeholder: 'Codigo interno', obrigatorio: true },
      { id: 'rankId', tipo: 'select', label: 'Cargo atual', obrigatorio: true, options: structure.ranks.map((item) => ({ label: item.nome, value: item.id })) },
      { id: 'departmentId', tipo: 'select', label: 'Departamento', obrigatorio: true, options: structure.departments.map((item) => ({ label: item.nome, value: item.id })) },
      { id: 'divisionId', tipo: 'select', label: 'Divisao', obrigatorio: false, options: structure.divisions.map((item) => ({ label: item.nome, value: item.id })) },
      { id: 'unitId', tipo: 'select', label: 'Unidade', obrigatorio: false, options: structure.units.map((item) => ({ label: item.nome, value: item.id })) },
      { id: 'observacoes', tipo: 'textarea', label: 'Observacoes', placeholder: 'Informacoes adicionais' },
      ...buildAdditionalFields(),
    ])
  },

  async getFormConfig() {
    return Promise.resolve(formConfigMock)
  },

  async generateEnrollmentNumber() {
    return Promise.resolve(nextEnrollmentNumber())
  },

  async getMemberDocuments(memberId: string) {
    return Promise.resolve(documentsMock.filter((item) => item.memberId === memberId))
  },

  async getEffectiveDashboardMetrics(): Promise<EffectiveDashboardMetrics> {
    return Promise.resolve({
      totalIntegrantes: membersMock.length,
      ativos: membersMock.filter((item) => item.status === 'ativo').length,
      afastados: membersMock.filter((item) => item.status === 'afastado').length,
      novosMembros: membersMock.filter((item) => item.dataEntrada.startsWith('2022') || item.dataEntrada.startsWith('2026')).length,
      promocoesRecentes: promotionsMock.length,
    })
  },

  async getStructure() {
    return Promise.resolve(getStructure())
  },

  async createMember(payload: Record<string, unknown>) {
    void payload
    return Promise.resolve({ success: true })
  },

  async updateMember(id: string, payload: Record<string, unknown>) {
    void id
    void payload
    return Promise.resolve({ success: true })
  },
}

export const rankDataSource = ranksMock
export const departmentDataSource = departmentsMock
export const divisionDataSource = divisionsMock
export const unitDataSource = unitsMock
export const promotionDataSource = promotionsMock
export const evaluationDataSource = evaluationsMock
export const warningDataSource = warningsMock
export const recognitionDataSource = recognitionsMock
export const historyDataSource = historyMock
