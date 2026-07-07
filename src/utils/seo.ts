import type { SeoContent } from '@/types/cms'

function setMeta(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setPropertyMeta(property: string, content: string) {
  let tag = document.querySelector(`meta[property="${property}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function applySeo(seo: SeoContent) {
  document.title = seo.title
  setMeta('description', seo.description)
  setMeta('keywords', seo.keywords.join(', '))
  setPropertyMeta('og:title', seo.title)
  setPropertyMeta('og:description', seo.description)
  setPropertyMeta('og:image', seo.socialImage)
}
