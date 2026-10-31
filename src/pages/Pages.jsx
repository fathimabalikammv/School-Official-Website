import { useEffect, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/Shell.jsx'
import { formatBytes, languageLabel, publicHref, publishedItem, publishedList, publishedPage, searchContent, sendInquiry, slotByPublicPath } from '../content.js'
import { usePageMeta } from '../meta.js'
import { isLive } from '../env.js'
import { PENDING, collections, pageByPath, textPages } from '../site.js'

export function TextPage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  const path = pathname.replace(new RegExp(`^/${locale}/`), '').replace(/\/$/, '')
  const resolved = pageByPath(path)
  const slot = slotByPublicPath(path)
  const [result, setResult] = useState(() => (isLive() ? null : { live: false }))
  usePageMeta(
    resolved
      ? {
          title: result?.row?.title || resolved.title,
          description: result?.row?.summary || '',
          path: pathname,
          index: Boolean(result?.row),
        }
      : null,
  )

  useEffect(() => {
    if (!slot || !isLive()) return undefined
    let ignore = false
    publishedPage(locale, slot.slug).then((value) => {
      if (!ignore) setResult(value)
    })
    return () => {
      ignore = true
    }
  }, [locale, slot])

  if (!resolved) {
    return (
      <div className="wrap band">
        <h1 className="page-title">This page is not available</h1>
        <p>
          <Link to={`/${locale}`}>Home</Link>
        </p>
      </div>
    )
  }

  if (result === null) {
    return (
      <article className="wrap band measure">
        <h1 className="page-title">{resolved.title}</h1>
        <p>Loading.</p>
      </article>
    )
  }

  if (!result.live) {
    return (
      <article className="wrap band measure">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="pending">{PENDING}</p>
        <p className="sample-note">
          This heading is a menu label. The school has not supplied the text for this page.
        </p>
      </article>
    )
  }

  if (!result || result.error) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">{resolved.title}</h1>
        <p>This page could not be loaded.</p>
      </div>
    )
  }

  if (!result.row) {
    if (locale !== 'en') return <MissingLanguage />
    return (
      <article className="wrap band measure">
        <h1 className="page-title">{resolved.title}</h1>
        <p>This page has not been published.</p>
      </article>
    )
  }

  return (
    <article className="wrap band measure" lang={locale}>
      <p className="eyebrow">{resolved.group}</p>
      <h1 className="page-title">{result.row.title}</h1>
      <hr className="gold-rule" aria-hidden="true" />
      {result.row.summary ? <p>{result.row.summary}</p> : null}
      {result.row.body ? <p className="prose">{result.row.body}</p> : null}
    </article>
  )
}

export function CollectionPage({ kind }) {
  const { locale } = useParams()
  const info = collections[kind]
  const [result, setResult] = useState(() => (isLive() ? null : { live: false }))

  useEffect(() => {
    if (!isLive()) return undefined
    let ignore = false
    publishedList(locale, kind).then((value) => {
      if (!ignore) setResult(value)
    })
    return () => {
      ignore = true
    }
  }, [locale, kind])

  if (result === null) {
    return (
      <section className="wrap band">
        <SectionHeading title={info.title} />
        <p>Loading.</p>
      </section>
    )
  }

  if (!result.live) {
    return (
      <section className="wrap band">
        <SectionHeading title={info.title} />
        <p className="empty-block">
          <strong>{info.empty}</strong>
          {kind === 'notices' ? (
            <span className="meta">
              <Link to={`/${locale}/archive`}>Archive</Link>
              {' · '}
              <Link to={`/${locale}/contact`}>Contact</Link>
            </span>
          ) : null}
        </p>
      </section>
    )
  }

  if (result.error) {
    return (
      <section className="wrap band">
        <SectionHeading title={info.title} />
        <p>This list could not be loaded.</p>
      </section>
    )
  }

  if (!result.rows?.length) {
    if (locale !== 'en') return <MissingLanguage />
    return (
      <section className="wrap band">
        <SectionHeading title={info.title} />
        <p className="empty-block">
          <strong>{info.empty}</strong>
        </p>
      </section>
    )
  }

  const type = { news: 'news', notices: 'notice', archive: 'notice', downloads: 'download', events: 'event', calendar: 'event', past: 'event', gallery: 'gallery' }[kind]

  return (
    <section className="wrap band">
      <SectionHeading title={info.title} />
      {result.rows.map((row) => {
        const href = publicHref(locale, type, row.slug)
        return (
          <Link className="row-link" key={row.id} to={href || `/${locale}`}>
            <strong>{row.title}</strong>
            <span className="meta">{row.summary || languageLabel(locale)}</span>
          </Link>
        )
      })}
    </section>
  )
}

function documentLabel(asset) {
  const size = formatBytes(asset.byte_size)
  return size ? `${asset.original_name} (PDF, ${size})` : `${asset.original_name} (PDF)`
}

export function ItemPage({ type, label }) {
  const { locale, slug } = useParams()
  const { pathname } = useLocation()
  const [result, setResult] = useState(() => (isLive() ? null : { live: false }))
  usePageMeta({
    title: result?.row?.title || (result && !result.row ? `This ${label} is not available` : ''),
    description: result?.row?.summary || '',
    path: pathname,
    index: Boolean(result?.row),
  })

  useEffect(() => {
    if (!isLive()) return undefined
    let ignore = false
    publishedItem(locale, type, slug).then((value) => {
      if (!ignore) setResult(value)
    })
    return () => {
      ignore = true
    }
  }, [locale, type, slug])

  if (result === null) {
    return (
      <div className="wrap band measure">
        <p>Loading.</p>
      </div>
    )
  }

  if (result.error) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This {label} is not available</h1>
        <p>This page could not be loaded.</p>
      </div>
    )
  }

  if (!result.live || !result.row) {
    if (result.live && locale !== 'en') return <MissingLanguage />
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This {label} is not available</h1>
        <p>Nothing has been published at this address.</p>
        <p>
          <Link to={`/${locale}`}>Home</Link>
        </p>
      </div>
    )
  }

  const item = result.row.content_items
  return (
    <article className="wrap band measure" lang={locale}>
      <h1 className="page-title">{result.row.title}</h1>
      {item?.notice_number ? <p>Notice {item.notice_number}</p> : null}
      {result.row.venue ? <p>{result.row.venue}</p> : null}
      {item?.starts_at ? <p>{new Date(item.starts_at).toLocaleString('en-GB')}</p> : null}
      {result.row.summary ? <p>{result.row.summary}</p> : null}
      {result.row.body ? <p className="prose">{result.row.body}</p> : null}
      {(result.assets || []).map((asset) =>
        asset.mime_type === 'application/pdf' ? (
          <p key={asset.id}>
            {asset.url ? <a href={asset.url}>{documentLabel(asset)}</a> : documentLabel(asset)}
          </p>
        ) : (
          <figure key={asset.id} className={type === 'news' ? 'news-photo' : undefined}>
            {asset.url ? (
              <img
                src={asset.url}
                alt={asset.alt || ''}
                width={asset.width || undefined}
                height={asset.height || undefined}
                loading="lazy"
                decoding="async"
              />
            ) : null}
            {asset.caption ? <figcaption>{asset.caption}</figcaption> : null}
          </figure>
        ),
      )}
    </article>
  )
}

export function ContactPage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  const [sent, setSent] = useState('')
  const [page, setPage] = useState(null)
  const [loaded, setLoaded] = useState(!isLive())
  const live = isLive()
  const missing = live && loaded && locale !== 'en' && !page
  usePageMeta({
    title: page?.title || 'Contact',
    description: page?.summary || '',
    path: pathname,
    index: !missing,
  })

  useEffect(() => {
    if (!live) return undefined
    let ignore = false
    publishedPage(locale, 'contact').then((result) => {
      if (ignore) return
      setPage(result.row || null)
      setLoaded(true)
    })
    return () => {
      ignore = true
    }
  }, [live, locale])

  async function onSubmit(event) {
    event.preventDefault()
    if (!live) {
      setSent('Nothing was sent.')
      return
    }
    const data = new FormData(event.currentTarget)
    const result = await sendInquiry({
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      message: String(data.get('message') || ''),
      locale,
      company: String(data.get('company') || ''),
    })
    setSent(result.error ? 'The message could not be sent.' : 'The message was sent.')
  }

  if (live && !loaded) {
    return (
      <article className="wrap band measure">
        <h1 className="page-title">Contact</h1>
        <p>Loading.</p>
      </article>
    )
  }

  if (live && locale !== 'en' && !page) return <MissingLanguage />

  return (
    <article className="wrap band measure">
      <p className="eyebrow">Visit</p>
      <h1 className="page-title">{page?.title || 'Contact'}</h1>
      <hr className="gold-rule" aria-hidden="true" />
      {page?.body ? <p className="prose">{page.body}</p> : live ? <p>This page has not been published.</p> : <p className="pending">{PENDING}</p>}
      {page?.body || live ? null : <p>The address, telephone, and email have not been approved for this site.</p>}
      <form className="notice-form" onSubmit={onSubmit}>
        {live ? null : <p>This form is not connected yet. Nothing you type will be sent or stored.</p>}
        <label>
          Name
          <input name="name" autoComplete="name" required={live} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required={live} />
        </label>
        <label>
          Message
          <textarea name="message" required={live} />
        </label>
        <label className="hp">
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
        <button className="button-primary" type="submit">
          Send message
        </button>
        {sent ? <p role="status">{sent}</p> : null}
      </form>
    </article>
  )
}

export function SearchPage() {
  const { locale } = useParams()
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() || ''
  const [remote, setRemote] = useState(null)
  const live = isLive()

  useEffect(() => {
    if (!live) return undefined
    let ignore = false
    searchContent(locale, q).then((result) => {
      if (!ignore) setRemote(result)
    })
    return () => {
      ignore = true
    }
  }, [live, locale, q])

  const pages = textPages.filter((page) => (q ? page.title.toLowerCase().includes(q.toLowerCase()) : false))
  const rows = live ? remote?.rows || [] : pages
  const count = rows.length

  return (
    <section className="wrap band">
      <h1 className="page-title">Search</h1>
      <p>{q ? `${count} result${count === 1 ? '' : 's'}` : 'Enter a word to search.'}</p>
      {live
        ? rows.map((row) => {
            const href = publicHref(locale, row.type, row.slug)
            if (!href) return null
            return (
              <Link className="row-link" key={row.id} to={href}>
                <strong>{row.title}</strong>
                <span className="meta">
                  {row.type} · {languageLabel(row.locale)}
                </span>
              </Link>
            )
          })
        : pages.map((page) => (
            <Link className="row-link" key={page.path} to={`/${locale}/${page.path}`}>
              <strong>{page.title}</strong>
              <span className="meta">Page · English</span>
            </Link>
          ))}
    </section>
  )
}

export function SitemapPage() {
  const { locale } = useParams()
  return (
    <section className="wrap band">
      <h1 className="page-title">Sitemap</h1>
      <ul>
        <li>
          <Link to={`/${locale}`}>Home</Link>
        </li>
        {textPages.map((page) => (
          <li key={page.path}>
            <Link to={`/${locale}/${page.path}`}>{page.title}</Link>
          </li>
        ))}
        <li>
          <Link to={`/${locale}/news`}>News</Link>
        </li>
        <li>
          <Link to={`/${locale}/notices`}>Notices</Link>
        </li>
        <li>
          <Link to={`/${locale}/downloads`}>Downloads</Link>
        </li>
        <li>
          <Link to={`/${locale}/archive`}>Archive</Link>
        </li>
        <li>
          <Link to={`/${locale}/events`}>Events</Link>
        </li>
        <li>
          <Link to={`/${locale}/events/calendar`}>Calendar</Link>
        </li>
        <li>
          <Link to={`/${locale}/events/past`}>Past events</Link>
        </li>
        <li>
          <Link to={`/${locale}/gallery`}>Gallery</Link>
        </li>
        <li>
          <Link to={`/${locale}/contact`}>Contact</Link>
        </li>
        <li>
          <Link to={`/${locale}/search`}>Search</Link>
        </li>
      </ul>
    </section>
  )
}

export function MissingLanguage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  const name = locale === 'si' ? 'සිංහල' : 'தமிழ்'
  usePageMeta({ title: name, path: pathname, index: false })
  return (
    <section className="wrap band measure">
      <h1 className="page-title" lang={locale}>
        {name}
      </h1>
      <p>
        This page is not yet available in {name}. You can read it in English, or return to the
        list.
      </p>
      <p className="sample-note">
        The Sinhala and Tamil wording of this sentence has not been written by the school yet, so
        the explanation above is in English.
      </p>
      <p className="stack">
        <Link to="/en">English home</Link>
        <Link to="/en/notices">Notices</Link>
      </p>
    </section>
  )
}

export function NotFoundPage() {
  const { pathname } = useLocation()
  usePageMeta({ title: 'This page is not available', path: pathname, index: false })
  return (
    <div className="wrap band measure">
      <h1 className="page-title">This page is not available</h1>
      <p>
        <Link to="/en">Home</Link>
      </p>
    </div>
  )
}

