import { historyDataSource, promotionDataSource } from '@/services/effective/memberService'

export const historyService = {
  async listHistory(memberId: string) {
    return Promise.resolve(historyDataSource.filter((item) => item.memberId === memberId))
  },

  async listPromotions(memberId: string) {
    return Promise.resolve(promotionDataSource.filter((item) => item.memberId === memberId))
  },
}
