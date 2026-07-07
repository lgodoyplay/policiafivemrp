import {
  institutionInfoMock,
  institutionalSeoMock,
  missionVisionMock,
} from '@/data/institution/history'
import { institutionalLeadersMock } from '@/data/institution/leaders'
import { institutionalStructureMock } from '@/data/institution/structure'
import { institutionalTimelineMock } from '@/data/institution/timeline'
import { institutionalValuesMock, technologyFeaturesMock } from '@/data/institution/values'
import type { AboutContent } from '@/types/cms'
import type { InstitutionalPageData } from '@/types/institution'

export const institutionService = {
  async getInstitutionInfo() {
    return Promise.resolve(institutionInfoMock)
  },

  async getMissionVision() {
    return Promise.resolve(missionVisionMock)
  },

  async getValues() {
    return Promise.resolve(institutionalValuesMock)
  },

  async getOrganizationStructure() {
    return Promise.resolve(institutionalStructureMock)
  },

  async getLeaders() {
    return Promise.resolve(institutionalLeadersMock)
  },

  async getTimeline() {
    return Promise.resolve(institutionalTimelineMock)
  },

  async getTechnologyFeatures() {
    return Promise.resolve(technologyFeaturesMock)
  },

  async getSeo() {
    return Promise.resolve(institutionalSeoMock)
  },

  async getAboutContent() {
    const info = await this.getInstitutionInfo()

    const aboutContent: AboutContent = {
      id: 'about',
      title: info.historyTitle,
      text: info.historyText,
      image: info.historyImage,
      cards: institutionalValuesMock.map((value) => ({
        id: value.id,
        icon: value.icon,
        title: value.title,
        description: value.description,
        order: value.order,
        active: value.active,
      })),
      active: true,
      order: 2,
    }

    return Promise.resolve(aboutContent)
  },

  async getInstitutionalPageData(): Promise<InstitutionalPageData> {
    const [info, missionVision, values, structure, leaders, timeline, technologies, seo] =
      await Promise.all([
        this.getInstitutionInfo(),
        this.getMissionVision(),
        this.getValues(),
        this.getOrganizationStructure(),
        this.getLeaders(),
        this.getTimeline(),
        this.getTechnologyFeatures(),
        this.getSeo(),
      ])

    return {
      info,
      missionVision,
      values,
      structure,
      leaders,
      timeline,
      technologies,
      seo,
    }
  },

  async getInstitutionalEditorConfig() {
    return Promise.resolve({
      canEditHistory: true,
      canEditMissionVision: true,
      canManageValues: true,
      canManageLeadership: true,
      canManageTimeline: true,
      canManageStructure: true,
    })
  },

  async getVisualSettings() {
    return Promise.resolve({
      logoUrl: undefined,
      crestUrl: undefined,
      faviconUrl: undefined,
      primaryColor: '#1a4f93',
      accentColor: '#c7a55f',
    })
  },
}
