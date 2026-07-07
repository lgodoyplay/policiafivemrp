import { rankDataSource } from '@/services/effective/memberService'

export const rankService = {
  async listRanks() {
    return Promise.resolve(rankDataSource.filter((item) => item.ativo).sort((a, b) => a.ordem - b.ordem))
  },
}
