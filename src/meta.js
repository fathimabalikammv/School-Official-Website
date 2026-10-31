import { createContext, useContext, useEffect } from 'react'
import { isLive } from './env.js'
import { PUBLIC_NAME, collections, isLocale, pageByPath } from './site.js'

const FALLBACK = `Official school website of ${PUBLIC_NAME}.`

export const PageMetaContext = createContext(() => {})

export function usePageMeta(meta) {
  const setPageMeta = useContext(PageMetaContext)
  const title = meta?.title || ''
  const description = meta?.description || ''
  const index = Boolean(meta?.index)
  const path = meta?.path || ''
  useEffect(() => {
    setPageMeta({ title, description, index, path })
    return () => setPageMeta(null)
  }, [setPageMeta, title, description, index, path])
}

function cleanDescription(value, title) {
  const text = String(value || '').replace(/\s+/g, ' ').trim()
  if (text) return text.length <= 160 ? text : `${text.slice(0, 157).trim()}...`
  if (title && title !== PUBLIC_NAME) return `${title}. ${FALLBACK}`
  return FALLBACK
}

function tag(selector, create) {
  let node = document.head.querySelector(selector)
  if (!node) {
    node = create()
    document.head.appendChild(node)
  }
  return node
}

function og(property, content) {
  const node = tag(`meta[property="${property}"]`, () => {
    const el = document.createElement('meta')
    el.setAttribute('property', property)
    return el
  })
  node.setAttribute('content', content)
}

export function applyMeta({ title, description, path, index }) {
  const full = title && title !== PUBLIC_NAME ? `${title} · ${PUBLIC_NAME}` : PUBLIC_NAME
  const summary = cleanDescription(description, title)
  const href = `${window.location.origin}${path || window.location.pathname}`
  document.title = full
  tag('meta[name="description"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('name', 'description')
    return el
  }).setAttribute('content', summary)
  tag('meta[name="robots"]', () => {
    const el = document.createElement('meta')
    el.setAttribute('name', 'robots')
    return el
  }).setAttribute('content', index ? 'index,follow' : 'noindex,follow')
  tag('link[rel="canonical"]', () => {
    const el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    return el
  }).setAttribute('href', href)
  og('og:title', full)
  og('og:description', summary)
  og('og:type', 'website')
  og('og:url', href)
  og('og:locale', 'en_GB')
}

const ITEM_TITLES = {
  news: 'News',
  notices: 'Official notices',
  downloads: 'Downloads',
  events: 'Events',
  gallery: 'Gallery',
}

export function metaForPath(pathname) {
  const path = pathname.split('?')[0]
  if (path.startsWith('/admin')) {
    return { title: 'Staff', description: '', path: '/admin', index: false }
  }
  const parts = path.split('/').filter(Boolean)
  const locale = parts[0]
  const key = parts.slice(1).join('/')
  if (!isLocale(locale)) {
    return { title: 'This page is not available', description: '', path, index: false }
  }
  if ((locale === 'si' || locale === 'ta') && !isLive()) {
    return {
      title: locale === 'si' ? 'සිංහල' : 'தமிழ்',
      description: '',
      path,
      index: false,
    }
  }
  if (!key) return { title: PUBLIC_NAME, description: '', path, index: true }
  if (key === 'search') return { title: 'Search', description: '', path: `/${locale}/search`, index: false }
  if (key === 'contact') return { title: 'Contact', description: '', path, index: true }
  if (key === 'sitemap') return { title: 'Sitemap', description: '', path, index: true }
  const page = pageByPath(key)
  if (page) return { title: page.title, description: '', path, index: true }
  const collectionKey = key === 'events/calendar' ? 'calendar' : key === 'events/past' ? 'past' : key
  if (collections[collectionKey]) {
    return { title: collections[collectionKey].title, description: '', path, index: true }
  }
  const [section, slug, extra] = key.split('/')
  if (slug && !extra && ITEM_TITLES[section] && !(section === 'events' && (slug === 'calendar' || slug === 'past'))) {
    return { title: ITEM_TITLES[section], description: '', path, index: true }
  }
  return { title: 'This page is not available', description: '', path, index: false }
}
