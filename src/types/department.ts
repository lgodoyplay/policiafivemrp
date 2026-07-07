import type { CmsIconName } from '@/types/cms'

export type Department = {
  id: string
  nome: string
  slug: string
  sigla: string
  descricao: string
  historia: string
  imagem: string
  icone: CmsIconName
  responsavel: string
  ordem: number
  ativo: boolean
  categoria?: string
  imagemPrincipal?: string
  galeria?: string[]
}

export type Division = {
  id: string
  departmentId: string
  nome: string
  descricao: string
  imagem: string
  ordem: number
  ativo: boolean
}

export type Unit = {
  id: string
  divisionId: string
  nome: string
  descricao: string
  imagem: string
  ordem: number
  ativo: boolean
}

export type DepartmentMember = {
  id: string
  departmentId: string
  nome: string
  funcao: string
  foto?: string
  descricao?: string
  ordem: number
  ativo: boolean
}

export type DepartmentTreeNode = {
  id: string
  parentId: string | null
  nome: string
  descricao: string
  tipo: 'departamento' | 'divisao' | 'unidade'
  imagem?: string
  ordem: number
  ativo: boolean
}

export type DepartmentPage = {
  department: Department
  divisions: Division[]
  units: Unit[]
  members: DepartmentMember[]
  areasAtuacao: Array<{
    id: string
    area: string
    descricao: string
    icone: CmsIconName
    ordem: number
    ativo: boolean
  }>
  organizationTree: DepartmentTreeNode[]
  seo: {
    title: string
    description: string
    socialImage: string
  }
}
