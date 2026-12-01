import { useEffect } from 'react'
import { SITE_URL, SITE_NAME } from '../data/site.js'

// Runtime SEO mirror of what the prerender script injects into static HTML.
export default function Seo({ title, description, path = '/', jsonLd = null }) {
  const fullTitle = path === '/' || title.endsWith(`| ${SITE_NAME}`) ? title : `${title} | ${SITE_NAME}`
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  useEffect(() => {
    document.title = fullTitle
    const set = (attr, name, content) => {
      let el = document.querySelector(`meta[${attr}="${name}"]`)
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el) }
      el.setAttribute('content', content)
    }
    set('name', 'description', description)
    set('property', 'og:title', fullTitle)
    set('property', 'og:description', description)
    set('property', 'og:url', url)
    set('name', 'twitter:title', fullTitle)
    set('name', 'twitter:description', description)
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); document.head.appendChild(link) }
    link.setAttribute('href', url)
    let old = document.getElementById('seo-jsonld')
    if (old) old.remove()
    const data = {
      '@context': 'https://schema.org', '@type': 'WebPage', name: fullTitle,
      description, url, inLanguage: 'bn',
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'হোম', item: `${SITE_URL}/` },
        ...(path === '/' ? [] : [{ '@type': 'ListItem', position: 2, name: title, item: url }]),
      ] },
      ...(jsonLd || {}),
    }
    const s = document.createElement('script')
    s.id = 'seo-jsonld'; s.type = 'application/ld+json'
    s.textContent = JSON.stringify(data)
    document.head.appendChild(s)
  }, [fullTitle, description, url, title, path, jsonLd])
  return null
}
