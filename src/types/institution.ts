import type { CmsButton, CmsIconName } from '@/types/cms'

export type BreadcrumbItem = {
  label: string
  path?: string
}

export type InstitutionHero = {
  title: string
  subtitle: string
  backgroundImage: string
  breadcrumb: BreadcrumbItem[]
  active: boolean
}

export type InstitutionInfo = {
  hero: InstitutionHero
  historyTitle: string
  historyText: string
  historyImage: string
  ctaTitle: string
  ctaDescription: string
  ctaImage: string
  ctaButtons: CmsButton[]
}

export type MissionVision = {
  missionTitle: string
  missionDescription: string
  missionIcon: CmsIconName
  visionTitle: string
  visionDescription: string
  visionIcon: CmsIconName
  active: boolean
}

export type ValueItem = {
  id: string
  title: string
  description: string
  icon: CmsIconName
  order: number
  active: boolean
}

export type TimelineItem = {
  id: string
  year: string
  title: string
  description: string
  image: string
  order: number
  active: boolean
}

export type OrganizationStructure = {
  id: string
  parentId: string | null
  name: string
  description: string
  icon: CmsIconName
  image?: string
  order: number
  active: boolean
}

export type LeaderProfile = {
  id: string
  name: string
  role: string
  photo: string
  description: string
  order: number
  active: boolean
}

export type TechnologyFeature = {
  id: string
  title: string
  description: string
  icon: CmsIconName
  image?: string
  active: boolean
  order: number
}

export type InstitutionalSeo = {
  title: string
  description: string
  keywords: string[]
  socialImage: string
}

export type InstitutionalPageData = {
  info: InstitutionInfo
  missionVision: MissionVision
  values: ValueItem[]
  structure: OrganizationStructure[]
  leaders: LeaderProfile[]
  timeline: TimelineItem[]
  technologies: TechnologyFeature[]
  seo: InstitutionalSeo
}
