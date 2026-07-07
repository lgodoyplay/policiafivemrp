import { departmentDataSource, divisionDataSource, unitDataSource } from '@/services/effective/memberService'

export const effectiveDepartmentService = {
  async listDepartments() {
    return Promise.resolve(departmentDataSource.filter((item) => item.ativo))
  },

  async listDivisions() {
    return Promise.resolve(divisionDataSource.filter((item) => item.ativo))
  },

  async listUnits() {
    return Promise.resolve(unitDataSource.filter((item) => item.ativo))
  },
}
