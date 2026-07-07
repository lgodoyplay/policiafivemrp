function setRobotsMeta(content: string) {
  let tag = document.querySelector('meta[name="robots"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'robots')
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function applyAdminSeo(title: string) {
  document.title = title
  setRobotsMeta('noindex, nofollow')
}
