import { evaluationDataSource, recognitionDataSource, warningDataSource } from '@/services/effective/memberService'

export const evaluationService = {
  async listEvaluations(memberId: string) {
    return Promise.resolve(evaluationDataSource.filter((item) => item.memberId === memberId))
  },

  async listWarnings(memberId: string) {
    return Promise.resolve(warningDataSource.filter((item) => item.memberId === memberId))
  },

  async listRecognitions(memberId: string) {
    return Promise.resolve(recognitionDataSource.filter((item) => item.memberId === memberId))
  },
}
