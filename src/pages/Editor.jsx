import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  PAGE_SLOTS,
  checkFile,
  fileExtension,
  fromLocalInput,
  languageLabel,
  publicHref,
  sectionByPath,
  statusLabel,
  toLocalInput,
  validSlug,
  slugify,
} from '../content.js'
import { isLive } from '../env.js'
import { getSupabase } from '../supabase.js'

const LOCALES = ['en', 'si', 'ta']

function emptyShared() {
  return {
    notice_number: '',
    category: '',
    expires_at: '',
    starts_at: '',
    ends_at: '',
    album_date: '',
  }
}

function sharedFromItem(item) {
  return {
    notice_number: item?.notice_number || '',
    category: item?.category || '',
    expires_at: toLocalInput(item?.expires_at),
    starts_at: toLocalInput(item?.starts_at),
    ends_at: toLocalInput(item?.ends_at),
    album_date: item?.album_date || '',
  }
}

function sharedPayload(type, shared) {
  if (type === 'notice') {
    return {
      notice_number: shared.notice_number.trim() || null,
      category: shared.category.trim() || null,
      expires_at: fromLocalInput(shared.expires_at),
    }
  }
  if (type === 'news') return { category: shared.category.trim() || null }
  if (type === 'event') {
    return {
      starts_at: fromLocalInput(shared.starts_at),
      ends_at: fromLocalInput(shared.ends_at),
    }
  }
  if (type === 'gallery') {
    return {
      album_date: shared.album_date || null,
      category: shared.category.trim() || null,
    }
  }
  return {}
}

function closedCopy(title) {
  return (
    <div className="measure">
      <h1>{title}</h1>
      <p>
        Writing and publishing need the school database. The project address and the anon key are
        not set in this copy, so this screen does not save anything.
      </p>
      <p>
        <Link to="/admin">Overview</Link>
      </p>
    </div>
  )
}

function StatusWord({ status }) {
  const label = statusLabel(status)
  const tone = status === 'published' ? 'status-published' : status === 'withdrawn' ? 'status-withdrawn' : ''
  return <strong className={tone}>{label}</strong>
}

async function prepareImage(file) {
  if (!file?.type?.startsWith('image/')) return file
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    return file
  }
  try {
    const edge = Math.max(bitmap.width, bitmap.height)
    const scale = edge > 2000 ? 2000 / edge : 1
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(bitmap, 0, 0, width, height)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.82))
    if (!blob) return file
    if (scale === 1 && blob.size >= file.size) {
      file.preparedWidth = bitmap.width
      file.preparedHeight = bitmap.height
      return file
    }
    const next = new File([blob], `${file.name.replace(/\.[^.]+$/, '') || 'picture'}.webp`, {
      type: 'image/webp',
    })
    next.preparedWidth = width
    next.preparedHeight = height
    return next
  } finally {
    bitmap.close()
  }
}

async function readyFile(file, kind) {
  const prepared = kind === 'image' ? await prepareImage(file) : file
  const problem = checkFile(prepared, kind)
  return problem ? { error: problem } : { file: prepared }
}

async function uploadFile(db, { itemId, translationId, file, sortOrder }) {
  const ext = fileExtension(file)
  const assetId = crypto.randomUUID()
  const storagePath = `items/${String(itemId).toLowerCase()}/${assetId}.${ext}`
  const stored = await db.storage.from('school-media').upload(storagePath, file, {
    contentType: file.type,
    upsert: false,
  })
  if (stored.error) return { error: 'The file was not stored.' }
  const size = file.type.startsWith('image/')
    ? { width: file.preparedWidth || null, height: file.preparedHeight || null }
    : { width: null, height: null }
  const row = await db
    .from('assets')
    .insert({
      id: assetId,
      item_id: itemId,
      translation_id: translationId,
      storage_path: storagePath,
      mime_type: file.type,
      byte_size: file.size,
      original_name: file.name.slice(0, 200) || 'file',
      width: size.width,
      height: size.height,
      sort_order: sortOrder,
    })
    .select('id')
    .single()
  if (row.error) {
    await db.storage.from('school-media').remove([storagePath])
    return { error: 'The file was not recorded.' }
  }
  return { id: assetId }
}

async function removeAsset(db, asset) {
  const stored = await db.storage.from('school-media').remove([asset.storage_path])
  if (stored.error) return { error: 'The file was not removed.' }
  const row = await db.from('assets').delete().eq('id', asset.id)
  if (row.error) return { error: 'The file record was not removed.' }
  return {}
}

function saveError(error) {
  if (error?.code === '23505' || /duplicate|unique/i.test(error?.message || '')) {
    return 'That slug is already used in this language.'
  }
  if (/ends_at|starts_at/i.test(error?.message || '')) return 'The end is before the start.'
  return 'This language was not saved.'
}

export function ContentList() {
  const { section: sectionPath } = useParams()
  const section = sectionByPath(sectionPath)
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!section || !isLive()) return undefined
    let ignore = false
    getSupabase()
      .from('content_items')
      .select('id, type, updated_at, content_translations(locale, title, slug, status)')
      .eq('type', section.type)
      .order('updated_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (ignore) return
        if (queryError) setError('This list could not be loaded.')
        else setRows(data || [])
      })
    return () => {
      ignore = true
    }
  }, [section])

  if (!section) {
    return (
      <div className="measure">
        <h1>This page is not available</h1>
      </div>
    )
  }
  if (!isLive()) return closedCopy(section.title)

  const items = rows ? orderItems(rows, section.type) : null

  return (
    <div>
      <h1>{section.title}</h1>
      <p className="measure">{section.note}</p>
      {section.type === 'page' ? (
        <p className="measure">These are the fixed pages. Publishing one language does not publish the others.</p>
      ) : (
        <p>
          <Link className="button-primary" to={`/admin/${section.path}/new`}>
            {newLabel(section.title)}
          </Link>
        </p>
      )}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {items === null ? <p>Loading.</p> : null}
      {items?.length === 0 ? (
        <p>{section.type === 'page' ? 'The page slots are not in the database yet.' : 'Nothing has been saved here yet.'}</p>
      ) : null}
      <ul className="admin-links">
        {items?.map((item) => {
          const english = item.content_translations?.find((row) => row.locale === 'en')
          const title = english?.title || item.content_translations?.[0]?.title || 'Untitled'
          return (
            <li key={item.id}>
              <Link className="row-link" to={`/admin/${section.path}/${item.id}`}>
                <strong>{title}</strong>
                <span className="meta">{localeSummary(item.content_translations)}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function orderItems(items, type) {
  if (type !== 'page') return items
  const bySlug = new Map()
  for (const item of items) {
    const english = item.content_translations?.find((row) => row.locale === 'en')
    if (english?.slug) bySlug.set(english.slug, item)
  }
  const slotted = PAGE_SLOTS.map((slot) => bySlug.get(slot.slug)).filter(Boolean)
  const rest = items.filter((item) => !slotted.includes(item))
  return [...slotted, ...rest]
}

function localeSummary(translations) {
  return LOCALES.map((locale) => {
    const row = translations?.find((item) => item.locale === locale)
    return `${languageLabel(locale)} ${statusLabel(row?.status)}`
  }).join(' · ')
}

function newLabel(title) {
  if (title === 'Gallery') return 'New album'
  if (title === 'News') return 'New item'
  return `New ${title.toLowerCase().replace(/s$/, '')}`
}

export function ContentEditor() {
  const { section: sectionPath, id } = useParams()
  const section = sectionByPath(sectionPath)
  const isNew = !id
  const navigate = useNavigate()
  const [shared, setShared] = useState(emptyShared())
  const [translations, setTranslations] = useState([])
  const [assets, setAssets] = useState([])
  const [texts, setTexts] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(!isNew)
  const [pending, setPending] = useState('')
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    if (!section || !id || !isLive()) return undefined
    let ignore = false
    setLoading(true)
    loadEditor(id)
      .then((result) => {
        if (ignore) return
        if (result.error) {
          setError(result.error)
          setLoading(false)
          return
        }
        setShared(sharedFromItem(result.item))
        setTranslations(result.translations)
        setAssets(result.assets)
        setTexts(result.texts)
        setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [section, id])

  if (!section) {
    return (
      <div className="measure">
        <h1>This page is not available</h1>
      </div>
    )
  }
  if (!isLive()) return closedCopy(section.title)
  if (section.type === 'page' && isNew) {
    return (
      <div className="measure">
        <h1>Pages</h1>
        <p>Pages are the fixed slots already in the database. Choose one from the list.</p>
        <p>
          <Link to="/admin/pages">Pages</Link>
        </p>
      </div>
    )
  }

  async function reload(itemId) {
    const result = await loadEditor(itemId)
    if (result.error) {
      setError(result.error)
      return
    }
    setShared(sharedFromItem(result.item))
    setTranslations(result.translations)
    setAssets(result.assets)
    setTexts(result.texts)
  }

  async function ensureItem() {
    const db = getSupabase()
    const payload = { type: section.type, ...sharedPayload(section.type, shared) }
    if (section.type === 'event' && payload.ends_at && payload.starts_at && payload.ends_at < payload.starts_at) {
      return { error: 'The end is before the start.' }
    }
    if (id) {
      const updated = await db.from('content_items').update(payload).eq('id', id)
      if (updated.error) return { error: saveError(updated.error) }
      return { id }
    }
    const created = await db.from('content_items').insert(payload).select('id').single()
    if (created.error) return { error: 'The item was not created.' }
    return { id: created.data.id }
  }

  async function onSaveDetails(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setPending('details')
    const saved = await ensureItem()
    setPending('')
    if (saved.error) {
      setError(saved.error)
      return
    }
    if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
    else await reload(saved.id)
    setNotice('The shared details were saved.')
  }

  async function onSaveLanguage(locale, fields, status) {
    setError('')
    setNotice('')
    const title = fields.title.trim()
    const slug = section.type === 'page' ? pageSlug(translations) : fields.slug.trim() || slugify(title)
    if (!title) {
      setError('Type a title before saving this language.')
      return
    }
    if (!validSlug(slug)) {
      setError('Type a slug using lowercase letters, numbers, and hyphens.')
      return
    }
    let upload = null
    if (fields.file) {
      upload = await readyFile(fields.file, fileKind(section.type))
      if (upload.error) {
        setError(upload.error)
        return
      }
    }
    setPending(locale)
    const saved = await ensureItem()
    if (saved.error) {
      setPending('')
      setError(saved.error)
      return
    }
    const db = getSupabase()
    const existing = translations.find((row) => row.locale === locale)
    const payload = {
      title,
      slug,
      summary: fields.summary.trim() || null,
      body: fields.body.trim() || null,
      venue: section.type === 'event' ? fields.venue.trim() || null : null,
      approval_note: fields.approval_note.trim() || null,
      status,
      item_type: section.type,
    }
    let translationId = existing?.id
    if (translationId) {
      const updated = await db.from('content_translations').update(payload).eq('id', translationId).select('id').single()
      if (updated.error) {
        setPending('')
        setError(saveError(updated.error))
        return
      }
    } else {
      const inserted = await db
        .from('content_translations')
        .insert({ ...payload, item_id: saved.id, locale })
        .select('id')
        .single()
      if (inserted.error) {
        setPending('')
        setError(saveError(inserted.error))
        if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
        return
      }
      translationId = inserted.data.id
    }
    if (fields.file) {
      const kind = fileKind(section.type)
      const previous = assets.filter((asset) =>
        kind === 'pdf'
          ? asset.translation_id === translationId
          : asset.translation_id === null && asset.mime_type.startsWith('image/'),
      )
      for (const asset of previous) {
        const removed = await removeAsset(db, asset)
        if (removed.error) {
          setPending('')
          setError(removed.error)
          return
        }
      }
      const uploaded = await uploadFile(db, {
        itemId: saved.id,
        translationId: kind === 'pdf' ? translationId : null,
        file: upload.file,
        sortOrder: assets.length,
      })
      if (uploaded.error) {
        setPending('')
        setError(uploaded.error)
        if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
        return
      }
    }
    const textError = await savePictureText(db, locale, fields.pictures)
    setPending('')
    if (textError) {
      setError(textError)
      return
    }
    if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
    else await reload(saved.id)
    setNotice(status === 'published' ? 'This language was published. The others were left as they are.' : 'This language was saved as a draft.')
  }

  async function onStatus(translation, status) {
    if (status === 'withdrawn' && !window.confirm('Withdraw this language? It leaves the public site, including its file.')) return
    setPending(translation.locale)
    setError('')
    const { error: updateError } = await getSupabase().from('content_translations').update({ status }).eq('id', translation.id)
    setPending('')
    if (updateError) {
      setError('The status was not changed.')
      return
    }
    await reload(id)
    setNotice('The status was saved.')
  }

  async function onAddPictures(fileList) {
    const prepared = []
    for (const file of fileList) {
      const ready = await readyFile(file, 'image')
      if (ready.error) {
        setError(ready.error)
        return
      }
      prepared.push(ready.file)
    }
    setPending('pictures')
    const saved = await ensureItem()
    if (saved.error) {
      setPending('')
      setError(saved.error)
      return
    }
    const db = getSupabase()
    for (const [index, file] of prepared.entries()) {
      const uploaded = await uploadFile(db, {
        itemId: saved.id,
        translationId: null,
        file,
        sortOrder: assets.length + index,
      })
      if (uploaded.error) {
        setPending('')
        setError(uploaded.error)
        if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
        return
      }
    }
    setPending('')
    if (!id) navigate(`/admin/${section.path}/${saved.id}`, { replace: true })
    else {
      await reload(saved.id)
      setNotice('The pictures were added. They stay private until a language of this album is published.')
    }
  }

  async function onRemoveAsset(asset) {
    setPending(asset.id)
    const removed = await removeAsset(getSupabase(), asset)
    setPending('')
    if (removed.error) {
      setError(removed.error)
      return
    }
    await reload(id)
  }

  const english = translations.find((row) => row.locale === 'en')

  return (
    <div>
      <h1>{isNew ? newLabel(section.title) : english?.title || section.title}</h1>
      <p className="measure">
        Edit one language at a time. English is open first. Publishing one language does not publish the others.
      </p>
      {(section.type === 'notice' || section.type === 'download') && (
        <p className="measure">
          An approval note can name who agreed the wording. An empty note does not block publishing.
        </p>
      )}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? <p role="status">{notice}</p> : null}
      {loading ? <p>Loading.</p> : null}
      {!loading && section.type !== 'page' ? (
        <form className="notice-form" onSubmit={onSaveDetails}>
          <SharedFields type={section.type} shared={shared} onChange={setShared} />
          <button className="button-quiet" type="submit" disabled={pending === 'details'}>
            Save details
          </button>
        </form>
      ) : null}
      {(section.type === 'gallery' || section.type === 'page') && !loading ? (
        <div className="lang-box">
          <h2>Pictures</h2>
          <p>
            JPEG, PNG, or WebP. Each picture is stored as WebP, with the long edge at most 2000 pixels,
            and must be 5 MB or smaller after that. SVG files are not accepted. A picture uploaded
            here is the picture shown on the public page. Remove it to show no picture.
          </p>
          <label htmlFor="album-pictures">
            Pictures
            <input
              id="album-pictures"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={(event) => {
                const list = event.target.files
                if (list?.length) onAddPictures(list)
                event.target.value = ''
              }}
            />
          </label>
          <ul className="admin-links">
            {assets
              .filter((asset) => asset.translation_id === null)
              .map((asset) => (
                <li key={asset.id}>
                  <p>{asset.original_name}</p>
                  <button type="button" className="button-quiet" disabled={pending === asset.id} onClick={() => onRemoveAsset(asset)}>
                    Remove picture
                  </button>
                </li>
              ))}
          </ul>
        </div>
      ) : null}
      {!loading ? (
        <>
          <div className="lang-tabs" role="tablist" aria-label="Language">
            {LOCALES.map((locale) => {
              const row = translations.find((item) => item.locale === locale)
              return (
                <button
                  key={locale}
                  type="button"
                  role="tab"
                  id={`lang-tab-${locale}`}
                  aria-selected={language === locale}
                  aria-controls={`lang-panel-${locale}`}
                  lang={locale === 'en' ? undefined : locale}
                  onClick={() => setLanguage(locale)}
                >
                  {languageLabel(locale)}
                  <span>{statusLabel(row?.status)}</span>
                </button>
              )
            })}
          </div>
          {LOCALES.map((locale) => (
            <LanguageBox
              key={`${locale}-${translations.find((row) => row.locale === locale)?.id || 'new'}-${assets.length}`}
              locale={locale}
              hidden={language !== locale}
              type={section.type}
              itemId={id}
              translation={translations.find((row) => row.locale === locale) || null}
              suggestedSlug={section.type === 'page' ? pageSlug(translations) : english?.slug || ''}
              assets={assets.filter((asset) => asset.translation_id === null && asset.mime_type !== 'application/pdf')}
              texts={texts.filter((row) => row.locale === locale)}
              ownFiles={assets.filter((asset) => asset.translation_id && translations.find((row) => row.locale === locale)?.id === asset.translation_id)}
              pending={pending === locale}
              onSave={onSaveLanguage}
              onStatus={onStatus}
              onRemove={onRemoveAsset}
            />
          ))}
        </>
      ) : null}
      <p>
        <Link to={`/admin/${section.path}`}>{section.title}</Link>
      </p>
    </div>
  )
}

function pageSlug(translations) {
  const english = translations.find((row) => row.locale === 'en')
  if (english?.slug) return english.slug
  const slot = PAGE_SLOTS.find((item) => translations.some((row) => row.slug === item.slug))
  return slot?.slug || ''
}

async function loadEditor(itemId) {
  const db = getSupabase()
  const item = await db
    .from('content_items')
    .select('id, type, notice_number, category, expires_at, starts_at, ends_at, album_date')
    .eq('id', itemId)
    .maybeSingle()
  if (item.error || !item.data) return { error: 'This item could not be loaded.' }
  const translations = await db
    .from('content_translations')
    .select('id, locale, title, slug, summary, body, venue, status, approval_note, published_at')
    .eq('item_id', itemId)
  if (translations.error) return { error: 'The languages could not be loaded.' }
  const assets = await db
    .from('assets')
    .select('id, translation_id, storage_path, mime_type, original_name, sort_order')
    .eq('item_id', itemId)
    .order('sort_order')
  if (assets.error) return { error: 'The files could not be loaded.' }
  const ids = (assets.data || []).map((asset) => asset.id)
  const texts = ids.length
    ? await db.from('asset_texts').select('asset_id, locale, caption, alt_text').in('asset_id', ids)
    : { data: [], error: null }
  if (texts.error) return { error: 'The picture text could not be loaded.' }
  return { item: item.data, translations: translations.data || [], assets: assets.data || [], texts: texts.data || [] }
}

async function savePictureText(db, locale, pictures) {
  if (!pictures?.length) return ''
  for (const picture of pictures) {
    const saved = await db.from('asset_texts').upsert(
      {
        asset_id: picture.id,
        locale,
        caption: picture.caption.trim() || null,
        alt_text: picture.alt.trim() || null,
      },
      { onConflict: 'asset_id,locale' },
    )
    if (saved.error) return 'The picture text was not saved.'
  }
  return ''
}

function fileKind(type) {
  if (type === 'notice' || type === 'download') return 'pdf'
  return 'image'
}

function SharedFields({ type, shared, onChange }) {
  function set(key, value) {
    onChange({ ...shared, [key]: value })
  }
  if (type === 'page') return null
  return (
    <div>
      <h2>Shared details</h2>
      <p>These facts are stored once, so the languages cannot disagree.</p>
      {(type === 'notice' || type === 'news' || type === 'gallery') && (
        <label>
          Category
          <input value={shared.category} onChange={(event) => set('category', event.target.value)} />
        </label>
      )}
      {type === 'notice' ? (
        <label>
          Notice number
          <input value={shared.notice_number} onChange={(event) => set('notice_number', event.target.value)} />
        </label>
      ) : null}
      {type === 'notice' ? (
        <div className="field-grid">
          <label>
            Expiry
            <input type="datetime-local" value={shared.expires_at} onChange={(event) => set('expires_at', event.target.value)} />
          </label>
        </div>
      ) : null}
      {type === 'event' ? (
        <div className="field-grid">
          <label>
            Start
            <input type="datetime-local" value={shared.starts_at} onChange={(event) => set('starts_at', event.target.value)} />
          </label>
          <label>
            End
            <input type="datetime-local" value={shared.ends_at} onChange={(event) => set('ends_at', event.target.value)} />
          </label>
        </div>
      ) : null}
      {type === 'gallery' ? (
        <div className="field-grid">
          <label>
            Album date
            <input type="date" value={shared.album_date} onChange={(event) => set('album_date', event.target.value)} />
          </label>
        </div>
      ) : null}
    </div>
  )
}

function LanguageBox({
  locale,
  hidden,
  type,
  itemId,
  translation,
  suggestedSlug,
  assets,
  texts,
  ownFiles,
  pending,
  onSave,
  onStatus,
  onRemove,
}) {
  const [title, setTitle] = useState(translation?.title || '')
  const [slug, setSlug] = useState(translation?.slug || (type === 'page' ? suggestedSlug : ''))
  const [summary, setSummary] = useState(translation?.summary || '')
  const [body, setBody] = useState(translation?.body || '')
  const [venue, setVenue] = useState(translation?.venue || '')
  const [approval, setApproval] = useState(translation?.approval_note || '')
  const [file, setFile] = useState(null)
  const [pictures, setPictures] = useState(() =>
    assets.map((asset) => {
      const text = texts.find((row) => row.asset_id === asset.id)
      return { id: asset.id, caption: text?.caption || '', alt: text?.alt_text || '' }
    }),
  )
  const lockedSlug = type === 'page'
  const href = translation && translation.status === 'published' ? publicHref(locale, type, translation.slug) : ''

  function fields() {
    return { title, slug, summary, body, venue, approval_note: approval, file, pictures }
  }

  return (
    <section
      className="lang-box"
      lang={locale === 'en' ? undefined : locale}
      hidden={hidden}
      role="tabpanel"
      id={`lang-panel-${locale}`}
      aria-labelledby={`lang-tab-${locale}`}
    >
      <h2>
        <StatusWord status={translation?.status} />
      </h2>
      <label>
        Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      {lockedSlug ? (
        <p>
          Slug <span className="meta">{slug || suggestedSlug}</span>
        </p>
      ) : (
        <label>
          Slug
          <input value={slug} onChange={(event) => setSlug(event.target.value)} spellCheck="false" />
        </label>
      )}
      <label>
        Summary
        <textarea value={summary} onChange={(event) => setSummary(event.target.value)} />
      </label>
      <label>
        Body
        <textarea value={body} onChange={(event) => setBody(event.target.value)} />
      </label>
      {type === 'event' ? (
        <label>
          Place
          <input value={venue} onChange={(event) => setVenue(event.target.value)} />
        </label>
      ) : null}
      <label>
        Approval note
        <textarea value={approval} onChange={(event) => setApproval(event.target.value)} />
      </label>
      {type === 'notice' || type === 'download' || type === 'news' || type === 'event' ? (
        <label>
          {type === 'notice' || type === 'download'
            ? 'PDF'
            : 'Picture, stored as WebP with the long edge at most 2000 pixels'}
          <input
            type="file"
            accept={type === 'notice' || type === 'download' ? 'application/pdf' : 'image/jpeg,image/png,image/webp'}
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
      ) : null}
      {ownFiles.map((asset) => (
        <p key={asset.id}>
          {asset.original_name}{' '}
          <button type="button" className="text-button" onClick={() => onRemove(asset)}>
            Remove file
          </button>
        </p>
      ))}
      {pictures.map((picture) => (
        <div key={picture.id}>
          <label>
            Caption
            <input
              value={picture.caption}
              onChange={(event) =>
                setPictures((current) =>
                  current.map((item) => (item.id === picture.id ? { ...item, caption: event.target.value } : item)),
                )
              }
            />
          </label>
          <label>
            Alt text
            <input
              value={picture.alt}
              onChange={(event) =>
                setPictures((current) =>
                  current.map((item) => (item.id === picture.id ? { ...item, alt: event.target.value } : item)),
                )
              }
            />
          </label>
        </div>
      ))}
      <p className="stack">
        <button type="button" className="button-quiet" disabled={pending} onClick={() => onSave(locale, fields(), 'draft')}>
          Save draft
        </button>
        <button type="button" className="button-primary" disabled={pending} onClick={() => onSave(locale, fields(), 'published')}>
          Publish this language
        </button>
      </p>
      {translation ? (
        <p className="stack">
          <Link to={`/admin/preview/${itemId}/${locale}`}>Preview</Link>
          {href ? <Link to={href}>View on the site</Link> : null}
          {translation.status === 'published' ? (
            <button type="button" className="text-button" disabled={pending} onClick={() => onStatus(translation, 'unpublished')}>
              Unpublish
            </button>
          ) : null}
          {translation.status !== 'withdrawn' ? (
            <button type="button" className="text-button" disabled={pending} onClick={() => onStatus(translation, 'withdrawn')}>
              Withdraw
            </button>
          ) : null}
        </p>
      ) : null}
    </section>
  )
}

export function PreviewPage() {
  const { id, locale } = useParams()
  const [row, setRow] = useState(null)
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isLive() || !id || !LOCALES.includes(locale)) return undefined
    let ignore = false
    getSupabase()
      .from('content_translations')
      .select('id, title, summary, body, venue, status, locale, item_type, slug')
      .eq('item_id', id)
      .eq('locale', locale)
      .maybeSingle()
      .then(async ({ data, error: queryError }) => {
        if (ignore) return
        if (queryError || !data) {
          setError(queryError ? 'This preview could not be loaded.' : 'This language has not been saved.')
          return
        }
        setRow(data)
        const assets = await getSupabase()
          .from('assets')
          .select('id, storage_path, original_name, mime_type, translation_id, alt_text')
          .eq('item_id', id)
        if (ignore || assets.error) return
        const visible = (assets.data || []).filter((asset) => asset.translation_id === null || asset.translation_id === data.id)
        const signed = []
        for (const asset of visible) {
          const url = await getSupabase().storage.from('school-media').createSignedUrl(asset.storage_path, 1800)
          signed.push({ ...asset, url: url.data?.signedUrl || '' })
        }
        if (!ignore) setFiles(signed)
      })
    return () => {
      ignore = true
    }
  }, [id, locale])

  if (!isLive()) return closedCopy('Preview')
  if (!LOCALES.includes(locale)) {
    return (
      <div className="measure">
        <h1>Preview</h1>
        <p>This language is not available.</p>
      </div>
    )
  }

  return (
    <article className="measure" lang={locale}>
      <h1>{row?.title || 'Preview'}</h1>
      <p>
        <StatusWord status={row?.status} /> This preview is only for staff. It is not a public address.
      </p>
      {error ? <p className="field-error">{error}</p> : null}
      {row?.summary ? <p>{row.summary}</p> : null}
      {row?.venue ? <p>{row.venue}</p> : null}
      {row?.body ? <p className="prose">{row.body}</p> : null}
      {files.map((file) =>
        file.mime_type === 'application/pdf' ? (
          <p key={file.id}>
            {file.url ? <a href={file.url}>{file.original_name}</a> : file.original_name}
          </p>
        ) : (
          <figure key={file.id}>
            {file.url ? <img src={file.url} alt={file.alt_text || ''} /> : null}
            {file.original_name ? <figcaption>{file.original_name}</figcaption> : null}
          </figure>
        ),
      )}
      <p>
        <Link to="/admin">Overview</Link>
      </p>
    </article>
  )
}
