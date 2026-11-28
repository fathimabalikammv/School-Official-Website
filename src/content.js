import { languageNames } from './site.js'
import { beginSlow, endSlow } from './motion.js'
import { isLive } from './env.js'

export const SECTIONS = [
  { path: 'pages', type: 'page', title: 'Pages', note: 'Fixed pages such as About, Academics, and Contact.' },
  { path: 'news', type: 'news', title: 'News', note: 'News items.' },
  { path: 'notices', type: 'notice', title: 'Notices', note: 'Notices and circulars.' },
  { path: 'events', type: 'event', title: 'Events', note: 'Events and the calendar.' },
  { path: 'gallery', type: 'gallery', title: 'Gallery', note: 'Albums.' },
  { path: 'downloads', type: 'download', title: 'Downloads', note: 'Files a parent can open.' },
]

export const PAGE_SLOTS = [
  { slug: 'about', path: 'about', title: 'School profile' },
  { slug: 'history', path: 'about/history', title: 'History' },
  { slug: 'founders', path: 'about/founders', title: 'Founders' },
  { slug: 'past-principals', path: 'about/past-principals', title: 'Past principals' },
  { slug: 'vision', path: 'about/vision', title: 'Vision and mission' },
  { slug: 'principal', path: 'about/principal', title: 'Principal' },
  { slug: 'deputy', path: 'about/deputy', title: 'Deputy principal' },
  { slug: 'identity', path: 'about/identity', title: 'School identity' },
  { slug: 'song', path: 'about/song', title: 'School song' },
  { slug: 'uniform', path: 'about/uniform', title: 'Uniform' },
  { slug: 'houses', path: 'about/houses', title: 'Houses' },
  { slug: 'map', path: 'about/map', title: 'School map' },
  { slug: 'rules', path: 'about/rules', title: 'Rules and regulations' },
  { slug: 'academics', path: 'academics', title: 'Academics' },
  { slug: 'primary', path: 'academics/primary', title: 'Primary' },
  { slug: 'secondary', path: 'academics/secondary', title: 'Secondary' },
  { slug: 'grades', path: 'academics/grades', title: 'Grades and subjects' },
  { slug: 'mediums', path: 'academics/mediums', title: 'Language mediums' },
  { slug: 'examinations', path: 'academics/examinations', title: 'Examination information' },
  { slug: 'scholarship', path: 'academics/scholarship', title: 'Scholarship records' },
  { slug: 'ordinary-level', path: 'academics/ordinary-level', title: 'Ordinary Level records' },
  { slug: 'advanced-level', path: 'academics/advanced-level', title: 'Advanced Level records' },
  { slug: 'resources', path: 'academics/resources', title: 'Learning resources' },
  { slug: 'student-life', path: 'student-life', title: 'Student life' },
  { slug: 'sports', path: 'student-life/sports', title: 'Sports' },
  { slug: 'clubs', path: 'student-life/clubs', title: 'Clubs and societies' },
  { slug: 'achievements', path: 'student-life/achievements', title: 'Achievements' },
  { slug: 'activities', path: 'student-life/activities', title: 'Activities' },
  { slug: 'community', path: 'community', title: 'School community' },
  { slug: 'staff', path: 'community/staff', title: 'Staff' },
  { slug: 'oga', path: 'community/oga', title: "Old Girls' Association" },
  { slug: 'development', path: 'community/development', title: 'School development' },
  { slug: 'contact', path: 'contact', title: 'Contact' },
  { slug: 'privacy', path: 'privacy', title: 'Privacy' },
]

export const STATUS_LABELS = {
  draft: 'Draft',
  published: 'Published',
  unpublished: 'Unpublished',
  withdrawn: 'Withdrawn',
}

const MIME = {
  'image/jpeg': { ext: 'jpg', max: 5 * 1024 * 1024, kind: 'image' },
  'image/png': { ext: 'png', max: 5 * 1024 * 1024, kind: 'image' },
  'image/webp': { ext: 'webp', max: 5 * 1024 * 1024, kind: 'image' },
  'application/pdf': { ext: 'pdf', max: 15 * 1024 * 1024, kind: 'pdf' },
}

export function sectionByPath(path) {
  return SECTIONS.find((section) => section.path === path) || null
}

export function pageSlot(slug) {
  return PAGE_SLOTS.find((slot) => slot.slug === slug) || null
}

export function slotByPublicPath(path) {
  return PAGE_SLOTS.find((slot) => slot.path === path) || null
}

export function publicHref(locale, type, slug) {
  if (type === 'page') {
    const slot = pageSlot(slug)
    return slot ? `/${locale}/${slot.path}` : ''
  }
  const section = SECTIONS.find((item) => item.type === type)
  if (!section || section.path === 'pages') return ''
  return `/${locale}/${section.path}/${slug}`
}

export function statusLabel(status) {
  return STATUS_LABELS[status] || 'Missing'
}

export function languageLabel(code) {
  return languageNames.find((item) => item.code === code)?.label || code
}

export function slugify(value) {
  return String(value || '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

export function validSlug(value) {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)
}

export function checkFile(file, kind) {
  const spec = MIME[file?.type]
  if (!spec || (kind === 'image' && spec.kind !== 'image') || (kind === 'pdf' && spec.kind !== 'pdf')) {
    return kind === 'pdf' ? 'Use a PDF.' : 'Use a JPEG, PNG, or WebP picture.'
  }
  if (file.size > spec.max) {
    return spec.kind === 'pdf' ? 'This PDF is larger than 15 MB.' : 'This picture is larger than 5 MB.'
  }
  return ''
}

export function fileExtension(file) {
  return MIME[file?.type]?.ext || ''
}

export function formatBytes(bytes) {
  const size = Number(bytes)
  if (!size || size < 0) return ''
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

export function toLocalInput(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (part) => String(part).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function fromLocalInput(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString()
}

async function database() {
  if (!isLive()) return null
  const { getSupabase } = await import('./supabase.js')
  return getSupabase()
}

function likePattern(value) {
  const cleaned = String(value).replace(/[%_\\,()."']/g, ' ').trim()
  return cleaned ? `%${cleaned}%` : ''
}

export async function publishedPage(locale, slug) {
  beginSlow()
  try {
    const db = await database()
    if (!db) return { live: false }
    const { data, error } = await db
      .from('content_translations')
      .select('id, item_id, title, slug, summary, body, venue, published_at, locale')
      .eq('item_type', 'page')
      .eq('locale', locale)
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle()
    if (error) return { live: true, error: true }
    if (!data) return { live: true, row: null, assets: [] }
    const assets = await publicAssets(db, data.item_id, data.id, locale)
    return { live: true, row: data, assets }
  } finally {
    endSlow()
  }
}

async function coverMap(db, itemIds) {
  const ids = [...new Set(itemIds.filter(Boolean))]
  if (!ids.length) return new Map()
  const { data, error } = await db
    .from('assets')
    .select('id, item_id, storage_path, mime_type, alt_text, sort_order')
    .in('item_id', ids)
    .eq('public_read', true)
    .order('sort_order')
  if (error || !data?.length) return new Map()
  const first = new Map()
  for (const asset of data) {
    if (asset.mime_type === 'application/pdf' || first.has(asset.item_id)) continue
    const { data: signed } = await db.storage.from('school-media').createSignedUrl(asset.storage_path, 1800)
    if (signed?.signedUrl) first.set(asset.item_id, { url: signed.signedUrl, alt: asset.alt_text || '' })
  }
  return first
}

export async function publishedList(locale, kind) {
  beginSlow()
  try {
    const result = await loadList(locale, kind)
    if (!result.rows?.length) return result
    const db = await database()
    if (!db) return result
    const covers = await coverMap(db, result.rows.map((row) => row.item_id))
    return {
      ...result,
      rows: result.rows.map((row) => ({ ...row, cover: covers.get(row.item_id) || null })),
    }
  } finally {
    endSlow()
  }
}

async function loadList(locale, kind) {
  const db = await database()
  if (!db) return { live: false }
  if (kind === 'notices') {
    const { data, error } = await db
      .from('current_notices')
      .select('id, item_id, title, slug, summary, published_at, notice_number, locale')
      .eq('locale', locale)
      .order('published_at', { ascending: false })
    return error ? { live: true, error: true } : { live: true, rows: data || [] }
  }
  if (kind === 'archive') {
    const { data, error } = await db
      .from('archived_notices')
      .select('id, item_id, title, slug, summary, published_at, notice_number, locale')
      .eq('locale', locale)
      .order('published_at', { ascending: false })
    return error ? { live: true, error: true } : { live: true, rows: data || [] }
  }
  const type = { news: 'news', downloads: 'download', events: 'event', calendar: 'event', past: 'event', gallery: 'gallery' }[kind]
  if (!type) return { live: true, rows: [] }
  const { data, error } = await db
    .from('content_translations')
    .select('id, item_id, title, slug, summary, published_at, venue, content_items!inner(type, starts_at, ends_at, album_date, category)')
    .eq('status', 'published')
    .eq('locale', locale)
    .eq('item_type', type)
    .order('published_at', { ascending: false })
  if (error) return { live: true, error: true }
  const now = Date.now()
  let rows = data || []
  if (kind === 'events') {
    rows = rows.filter((row) => {
      const end = row.content_items?.ends_at || row.content_items?.starts_at
      return end && new Date(end).getTime() >= now
    })
  }
  if (kind === 'past') {
    rows = rows.filter((row) => {
      const end = row.content_items?.ends_at || row.content_items?.starts_at
      return end && new Date(end).getTime() < now
    })
  }
  if (kind === 'calendar' || kind === 'events' || kind === 'past') {
    rows = [...rows].sort((a, b) => {
      const left = new Date(a.content_items?.starts_at || 0).getTime()
      const right = new Date(b.content_items?.starts_at || 0).getTime()
      return kind === 'past' ? right - left : left - right
    })
  }
  return { live: true, rows }
}

export async function publishedItem(locale, type, slug) {
  beginSlow()
  try {
    const db = await database()
    if (!db) return { live: false }
    const { data, error } = await db
      .from('content_translations')
      .select('id, item_id, title, slug, summary, body, venue, published_at, locale, content_items!inner(type, notice_number, category, expires_at, starts_at, ends_at, album_date)')
      .eq('status', 'published')
      .eq('locale', locale)
      .eq('item_type', type)
      .eq('slug', slug)
      .maybeSingle()
    if (error) return { live: true, error: true }
    if (!data) return { live: true, row: null }
    const assets = await publicAssets(db, data.item_id, data.id, locale)
    return { live: true, row: data, assets }
  } finally {
    endSlow()
  }
}

async function publicAssets(db, itemId, translationId, locale) {
  const { data, error } = await db
    .from('assets')
    .select('id, storage_path, mime_type, original_name, alt_text, byte_size, width, height, sort_order, translation_id')
    .eq('item_id', itemId)
    .eq('public_read', true)
    .order('sort_order')
  if (error || !data?.length) return []
  const visible = data.filter((asset) => asset.translation_id === null || asset.translation_id === translationId)
  const ids = visible.map((asset) => asset.id)
  const texts = ids.length
    ? await db.from('asset_texts').select('asset_id, caption, alt_text').eq('locale', locale).in('asset_id', ids)
    : { data: [] }
  const byId = new Map((texts.data || []).map((row) => [row.asset_id, row]))
  const withUrls = []
  for (const asset of visible) {
    const text = byId.get(asset.id)
    const { data: signed } = await db.storage.from('school-media').createSignedUrl(asset.storage_path, 1800)
    withUrls.push({
      ...asset,
      caption: text?.caption || '',
      alt: text?.alt_text || asset.alt_text || '',
      url: signed?.signedUrl || '',
    })
  }
  return withUrls
}

async function publishedFacts(locale) {
  const db = await database()
  if (!db) return []
  const { data, error } = await db
    .from('facts')
    .select('id, value_text, sort_order, fact_translations(label, locale)')
    .eq('status', 'published')
    .order('sort_order')
  if (error || !data) return []
  return data
    .map((row) => {
      const label = (row.fact_translations || []).find((item) => item.locale === locale)?.label
      return label ? { id: row.id, value: row.value_text, label } : null
    })
    .filter(Boolean)
}

function withAssets(result) {
  if (!result?.row) return null
  return { ...result.row, assets: result.assets || [] }
}

export async function homeContent(locale) {
  const db = await database()
  if (!db) return { live: false }
  const [notices, news, events, gallery, downloads, about, community, vision, principal, identity, achievements, academics, studentLife, oga, contact, facts] = await Promise.all([
    publishedList(locale, 'notices'),
    publishedList(locale, 'news'),
    publishedList(locale, 'events'),
    publishedList(locale, 'gallery'),
    publishedList(locale, 'downloads'),
    publishedPage(locale, 'about'),
    publishedPage(locale, 'community'),
    publishedPage(locale, 'vision'),
    publishedPage(locale, 'principal'),
    publishedPage(locale, 'identity'),
    publishedPage(locale, 'achievements'),
    publishedPage(locale, 'academics'),
    publishedPage(locale, 'student-life'),
    publishedPage(locale, 'oga'),
    publishedPage(locale, 'contact'),
    publishedFacts(locale),
  ])
  return {
    live: true,
    notices: notices.rows?.slice(0, 4) || [],
    news: (news.rows || [])
      .filter((row) => {
        const published = new Date(row.published_at).getTime()
        return published && published >= Date.now() - 365 * 24 * 60 * 60 * 1000
      })
      .slice(0, 3),
    events: events.rows?.slice(0, 4) || [],
    gallery: gallery.rows?.slice(0, 4) || [],
    downloads: downloads.rows?.slice(0, 4) || [],
    about: withAssets(about),
    community: withAssets(community),
    vision: withAssets(vision),
    principal: withAssets(principal),
    identity: withAssets(identity),
    achievements: withAssets(achievements),
    academics: withAssets(academics),
    studentLife: withAssets(studentLife),
    oga: withAssets(oga),
    contact: withAssets(contact),
    facts,
    error: Boolean(notices.error || news.error || events.error),
  }
}

export async function searchContent(locale, query) {
  beginSlow()
  try {
    const db = await database()
    if (!db) return { live: false }
    const trimmed = query.trim()
    if (!trimmed) return { live: true, rows: [] }
    const pattern = likePattern(trimmed)
    if (!pattern) return { live: true, rows: [] }
    const { data, error } = await db
      .from('public_search')
      .select('id, type, locale, slug, title, summary, published_at')
      .eq('locale', locale)
      .or(`title.ilike."${pattern}",summary.ilike."${pattern}"`)
      .limit(50)
    if (error) return { live: true, error: true }
    return { live: true, rows: data || [] }
  } finally {
    endSlow()
  }
}

export async function sendInquiry({ name, email, message, locale, company }) {
  beginSlow()
  try {
    const db = await database()
    if (!db) return { live: false }
    const { error } = await db.rpc('submit_inquiry', {
      p_name: name,
      p_email: email,
      p_message: message,
      p_locale: locale,
      p_company: company || '',
    })
    if (error) return { live: true, error: true }
    return { live: true, error: false }
  } finally {
    endSlow()
  }
}
