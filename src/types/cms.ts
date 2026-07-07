export type CmsButton = {
  label: string
  link: string
}

export type CmsIconName =
  | 'police'
  | 'investigation'
  | 'document'
  | 'user'
  | 'course'
  | 'settings'
  | 'security'

export type HomeSection = {
  id: string
  title: string
  active: boolean
  order: number
}

export type HeroContent = HomeSection & {
  subtitle: string
  description: string
  backgroundImage: string
  primaryButton: CmsButton
  secondaryButton?: CmsButton
}

export type AboutCardItem = {
  id: string
  icon: CmsIconName
  title: string
  description: string
  order: number
  active: boolean
}

export type AboutContent = HomeSection & {
  text: string
  image: string
  cards: AboutCardItem[]
}

export type StatisticItem = {
  id: string
  title: string
  value: string
  icon: CmsIconName
  order: number
  active: boolean
}

export type DepartmentItem = {
  id: string
  name: string
  shortName: string
  image: string
  description: string
  icon: CmsIconName
  order: number
  active: boolean
}

export type RecruitmentContent = HomeSection & {
  description: string
  image: string
  button: CmsButton
}

export type NewsItem = {
  id: string
  title: string
  image: string
  category: string
  summary: string
  date: string
  slug: string
  order: number
  active: boolean
}

export type GalleryItem = {
  id: string
  title: string
  image: string
  category: string
  description: string
  order: number
  active: boolean
}

export type FinalCtaContent = HomeSection & {
  description: string
  image: string
  buttons: CmsButton[]
}

export type HeaderMenuItem = {
  id: string
  label: string
  path: string
  order: number
  active: boolean
}

export type HeaderContent = {
  logoUrl?: string
  appName: string
  loginButton: CmsButton
  menuItems: HeaderMenuItem[]
}

export type FooterLink = {
  id: string
  label: string
  path: string
  order: number
  active: boolean
}

export type SocialLink = {
  id: string
  label: string
  url: string
  icon: CmsIconName
  order: number
  active: boolean
}

export type FooterContent = {
  logoUrl?: string
  institutionalText: string
  links: FooterLink[]
  socialLinks: SocialLink[]
  contact: string
  copyright: string
}

export type SeoContent = {
  title: string
  description: string
  keywords: string[]
  socialImage: string
}

export type VisualSettings = {
  logoUrl?: string
  crestUrl?: string
  faviconUrl?: string
  primaryColor?: string
  accentColor?: string
}

export type HomeCmsPayload = {
  hero: HeroContent
  about: AboutContent
  statistics: StatisticItem[]
  departments: DepartmentItem[]
  recruitment: RecruitmentContent
  news: NewsItem[]
  gallery: GalleryItem[]
  finalCta: FinalCtaContent
  seo: SeoContent
}

export type PublicLayoutCmsPayload = {
  header: HeaderContent
  footer: FooterContent
  visualSettings: VisualSettings
}
