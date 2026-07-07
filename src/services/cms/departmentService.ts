import { departmentMembersMock, departmentsMock, divisionsMock, unitsMock } from '@/data/departments/data'
import type { DepartmentItem } from '@/types/cms'
import type { DepartmentPage } from '@/types/department'

type DepartmentListFilters = {
  search?: string
  category?: string
  sort?: 'ordem' | 'nome'
}

function toHomeDepartmentItem() {
  return departmentsMock.map<DepartmentItem>((item) => ({
    id: item.id,
    name: item.nome,
    shortName: item.sigla,
    image: item.imagem,
    description: item.descricao,
    icon: item.icone,
    order: item.ordem,
    active: item.ativo,
  }))
}

export const departmentService = {
  async getFeaturedDepartments() {
    return Promise.resolve(toHomeDepartmentItem())
  },

  async listDepartments(filters: DepartmentListFilters = {}) {
    const searchTerm = (filters.search ?? '').toLowerCase().trim()
    const category = (filters.category ?? '').trim()
    const sort = filters.sort ?? 'ordem'

    const data = departmentsMock
      .filter((department) => department.ativo)
      .filter((department) => {
        if (!searchTerm) return true
        return (
          department.nome.toLowerCase().includes(searchTerm) ||
          department.sigla.toLowerCase().includes(searchTerm) ||
          department.descricao.toLowerCase().includes(searchTerm)
        )
      })
      .filter((department) => {
        if (!category || category === 'todas') return true
        return department.categoria === category
      })
      .sort((a, b) => {
        if (sort === 'nome') return a.nome.localeCompare(b.nome)
        return a.ordem - b.ordem
      })

    return Promise.resolve(data)
  },

  async getDepartmentBySlug(slug: string) {
    const department = departmentsMock.find((item) => item.slug === slug && item.ativo)
    return Promise.resolve(department ?? null)
  },

  async getDivisionsByDepartmentId(departmentId: string) {
    return Promise.resolve(
      divisionsMock
        .filter((item) => item.departmentId === departmentId && item.ativo)
        .sort((a, b) => a.ordem - b.ordem),
    )
  },

  async getUnitsByDivisionId(divisionId: string) {
    return Promise.resolve(
      unitsMock.filter((item) => item.divisionId === divisionId && item.ativo).sort((a, b) => a.ordem - b.ordem),
    )
  },

  async getDepartmentPageBySlug(slug: string): Promise<DepartmentPage | null> {
    const department = await this.getDepartmentBySlug(slug)
    if (!department) return null

    const divisions = await this.getDivisionsByDepartmentId(department.id)
    const unitsNested = await Promise.all(divisions.map((division) => this.getUnitsByDivisionId(division.id)))
    const units = unitsNested.flat()
    const members = departmentMembersMock
      .filter((member) => member.departmentId === department.id && member.ativo)
      .sort((a, b) => a.ordem - b.ordem)

    const organizationTree = [
      {
        id: department.id,
        parentId: null,
        nome: department.nome,
        descricao: department.descricao,
        tipo: 'departamento' as const,
        imagem: department.imagem,
        ordem: 1,
        ativo: true,
      },
      ...divisions.map((division) => ({
        id: division.id,
        parentId: department.id,
        nome: division.nome,
        descricao: division.descricao,
        tipo: 'divisao' as const,
        imagem: division.imagem,
        ordem: division.ordem,
        ativo: division.ativo,
      })),
      ...units.map((unit) => ({
        id: unit.id,
        parentId: unit.divisionId,
        nome: unit.nome,
        descricao: unit.descricao,
        tipo: 'unidade' as const,
        imagem: unit.imagem,
        ordem: unit.ordem,
        ativo: unit.ativo,
      })),
    ]

    const areasAtuacao = divisions.map((division) => ({
      id: division.id,
      area: division.nome,
      descricao: division.descricao,
      icone: department.icone,
      ordem: division.ordem,
      ativo: division.ativo,
    }))

    return Promise.resolve({
      department,
      divisions,
      units,
      members,
      areasAtuacao,
      organizationTree,
      seo: {
        title: `Departamento - ${department.nome}`,
        description: department.descricao,
        socialImage: department.imagemPrincipal ?? department.imagem,
      },
    })
  },

  async getDepartmentFilterOptions() {
    const categories = Array.from(
      new Set(
        departmentsMock
          .map((item) => item.categoria)
          .filter((item): item is string => Boolean(item)),
      ),
    )
    return Promise.resolve({
      categories,
      sorting: [
        { value: 'ordem', label: 'Ordem institucional' },
        { value: 'nome', label: 'Nome (A-Z)' },
      ],
    })
  },

  async getDepartmentStorageSchema() {
    return Promise.resolve({
      imageFields: ['imagem_principal', 'galeria', 'icone'],
      storageBucket: 'departments',
      readyForSupabaseStorage: true,
    })
  },
}
