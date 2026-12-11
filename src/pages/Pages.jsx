import { useEffect, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { LinePlaceholder, ListPlaceholder, PageBanner } from '../components/PublicChrome.jsx'
import { pagePhotos } from '../photos.js'
import { contentBlocks, formatDate, paragraphs } from '../present.js'
import { formatBytes, languageLabel, publicHref, publishedItem, publishedList, publishedPage, searchContent, sendInquiry, slotByPublicPath } from '../content.js'
import { usePageMeta } from '../meta.js'
import { isLive } from '../env.js'
import { PENDING, collections, pageByPath, textPages } from '../site.js'

function PageHeading({ eyebrow, title, lang, section = 'about' }) {
  return <PageBanner section={section} eyebrow={eyebrow} title={title} lang={lang} />
}

function listKind(kind) {
  if (kind === 'gallery' || kind === 'events' || kind === 'past' || kind === 'news') return 'cards'
  return 'rows'
}

function collectionSection(kind) {
  if (kind === 'calendar' || kind === 'past') return 'events'
  return kind
}

function Line({ line }) {
  const link = line.match(/^(.*?)\s+—\s+(https?:\/\/\S+)$/)
  if (!link) return line
  return (
    <a href={link[2]} rel="noopener noreferrer">
      {link[1]}
    </a>
  )
}

function ArticleBody({ body }) {
  return contentBlocks(body).map((block, index) => {
    if (block.type === 'table') {
      const [head, ...rest] = block.rows
      return (
        <div className="table-scroll" key={`table-${index}`}>
          <table className="record-table">
            {head ? (
              <thead>
                <tr>
                  {head.map((cell, cellIndex) => (
                    <th key={cellIndex} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {rest.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    return block.lines.map((line, lineIndex) => (
      <p key={`line-${index}-${lineIndex}`}>
        <Line line={line} />
      </p>
    ))
  })
}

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

  const section = path.split('/')[0] || 'about'

  if (!resolved) {
    return (
      <>
        <PageHeading title="This page is not available" section={section} />
        <div className="wrap band">
          <p>
            <Link to={`/${locale}`}>Home</Link>
          </p>
        </div>
      </>
    )
  }

  const heading = (
    <PageHeading
      eyebrow={resolved.group}
      title={result?.row?.title || resolved.title}
      section={section}
    />
  )

  if (result === null) {
    return (
      <>
        {heading}
        <article className="wrap band measure" aria-busy="true">
          <LinePlaceholder />
        </article>
      </>
    )
  }

  if (!result.live) {
    return (
      <>
        {heading}
        <article className="wrap band measure">
          <p className="pending">{PENDING}</p>
        </article>
      </>
    )
  }

  if (result.error) {
    return (
      <>
        {heading}
        <div className="wrap band measure">
          <p>This page could not be loaded.</p>
        </div>
      </>
    )
  }

  const page = result.row
  if (!page) {
    if (locale !== 'en') return <MissingLanguage />
    return (
      <>
        {heading}
        <article className="wrap band measure">
          <p>This page has not been published.</p>
        </article>
      </>
    )
  }

  const stored = (result.assets || []).filter((asset) => asset.mime_type !== 'application/pdf' && asset.url)
  const pictures = stored.length ? stored : pagePhotos(slot?.slug)

  return (
    <>
      {heading}
      <article className="wrap band measure-wide" lang={slot?.slug === 'song' ? 'ta' : locale}>
        {page.summary ? <p className="lead">{page.summary}</p> : null}
        {pictures.map((asset) => (
          <img className="article-hero-img" key={asset.url || asset.id} src={asset.url} alt={asset.alt || ''} />
        ))}
        <ArticleBody body={page.body} />
      </article>
    </>
  )
}

function coverOf(row) {
  return row.cover?.url ? row.cover : null
}

function CollectionList({ kind, locale, type, rows }) {
  if (kind === 'gallery') {
    return (
      <div className="gallery-albums-grid">
        {rows.map((row) => (
          <Link className="gallery-tile-lg" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
            {coverOf(row)?.url ? <img src={coverOf(row).url} alt="" loading="lazy" /> : null}
            <div className="gallery-overlay-lg">
              <strong>{row.title}</strong>
              <span className="meta">{row.summary || formatDate(row.content_items?.album_date)}</span>
            </div>
          </Link>
        ))}
      </div>
    )
  }
  if (kind === 'events' || kind === 'past') {
    return (
      <div className="events-grid">
        {rows.map((row) => (
          <Link className="event-card" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
            {coverOf(row)?.url ? (
              <div className="event-card-img">
                <img src={coverOf(row).url} alt="" loading="lazy" />
              </div>
            ) : null}
            <div className="event-card-body">
              <strong>{row.title}</strong>
              <span className="meta">{formatDate(row.content_items?.starts_at)}</span>
              {row.venue ? <span className="meta">{row.venue}</span> : null}
              {row.summary ? <p className="event-desc">{row.summary}</p> : null}
            </div>
          </Link>
        ))}
      </div>
    )
  }
  if (kind === 'calendar') {
    return (
      <div className="calendar-list">
        {rows.map((row) => {
          const date = new Date(row.content_items?.starts_at)
          return (
            <Link className="calendar-row" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
              <div className="calendar-date">
                <span className="calendar-day">{Number.isNaN(date.getTime()) ? '' : date.getDate()}</span>
                <span className="calendar-month">{Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)}</span>
              </div>
              <div className="calendar-info">
                <strong>{row.title}</strong>
                <span className="meta">{[row.venue, formatDate(row.content_items?.starts_at)].filter(Boolean).join(' · ')}</span>
              </div>
            </Link>
          )
        })}
      </div>
    )
  }
  if (kind === 'downloads') {
    return rows.map((row) => (
      <Link className="download-row" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
        <div className="download-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M12 18v-6" />
            <path d="M9 15l3 3 3-3" />
          </svg>
        </div>
        <div className="download-info">
          <strong>{row.title}</strong>
          <span className="meta">{[formatDate(row.published_at), row.summary].filter(Boolean).join(' · ')}</span>
        </div>
      </Link>
    ))
  }
  if (kind === 'notices' || kind === 'archive') {
    return (
      <div className="notices-list">
        {rows.map((row) => (
          <Link className="notice-card" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
            <div className="notice-card-header">
              {row.notice_number ? <span className="notice-num">{row.notice_number}</span> : null}
            </div>
            <strong>{row.title}</strong>
            {row.summary ? <p>{row.summary}</p> : null}
            <div className="notice-card-footer">
              <span className="meta">{formatDate(row.published_at)}</span>
            </div>
          </Link>
        ))}
      </div>
    )
  }
  return (
    <div className="news-list">
      {rows.map((row) => (
        <Link className="news-card-lg" key={row.id} to={publicHref(locale, type, row.slug) || `/${locale}`}>
          {coverOf(row)?.url ? (
            <div className="news-card-lg-img">
              <img src={coverOf(row).url} alt="" loading="lazy" />
            </div>
          ) : null}
          <div className="news-card-lg-body">
            <strong>{row.title}</strong>
            {row.summary ? <p>{row.summary}</p> : null}
            <span className="meta">{formatDate(row.published_at)}</span>
          </div>
        </Link>
      ))}
    </div>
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

  const section = collectionSection(kind)
  const heading = <PageHeading title={info.title} section={section} />

  if (result === null) {
    return (
      <>
        {heading}
        <section className="wrap band" aria-busy="true">
          <ListPlaceholder kind={listKind(kind)} />
        </section>
      </>
    )
  }

  if (!result.live) {
    return (
      <>
        {heading}
        <section className="wrap band">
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
      </>
    )
  }

  if (result.error) {
    return (
      <>
        {heading}
        <section className="wrap band">
          <p>This list could not be loaded.</p>
        </section>
      </>
    )
  }

  const rows = result.rows || []
  if (!rows.length) {
    if (locale !== 'en') return <MissingLanguage />
    return (
      <>
        {heading}
        <section className="wrap band">
          <p className="empty-block">
            <strong>{info.empty}</strong>
          </p>
        </section>
      </>
    )
  }

  const type = { news: 'news', notices: 'notice', archive: 'notice', downloads: 'download', events: 'event', calendar: 'event', past: 'event', gallery: 'gallery' }[kind]

  return (
    <>
      {heading}
      <section className={kind === 'gallery' || kind === 'events' || kind === 'past' ? 'wrap band' : 'wrap band measure-wide'}>
        <CollectionList kind={kind} locale={locale} type={type} rows={rows} />
      </section>
    </>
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

  const section = { news: 'news', notice: 'notices', download: 'downloads', event: 'events', gallery: 'gallery' }[type] || 'news'
  const headingTitle = result?.row?.title || label.charAt(0).toUpperCase() + label.slice(1)
  const heading = <PageHeading title={headingTitle} section={section} />

  if (result === null) {
    return (
      <>
        {heading}
        <article className="wrap band measure" aria-busy="true">
          <LinePlaceholder />
        </article>
      </>
    )
  }

  if (result.error) {
    return (
      <>
        <PageHeading title={`This ${label} is not available`} section={section} />
        <div className="wrap band measure">
          <p>This page could not be loaded.</p>
        </div>
      </>
    )
  }

  if (!result.live || !result.row) {
    if (result.live && locale !== 'en') return <MissingLanguage />
    return (
      <>
        <PageHeading title={`This ${label} is not available`} section={section} />
        <div className="wrap band measure">
          <p>Nothing has been published at this address.</p>
          <p>
            <Link to={`/${locale}`}>Home</Link>
          </p>
        </div>
      </>
    )
  }

  const item = result.row.content_items
  const pictures = (result.assets || []).filter((asset) => asset.mime_type !== 'application/pdf' && asset.url)
  return (
    <>
      {heading}
      <article className="wrap band measure-wide" lang={locale}>
      {item?.notice_number ? <p className="meta">Notice {item.notice_number}</p> : null}
      {result.row.venue ? <p className="meta">{result.row.venue}</p> : null}
      {item?.starts_at ? <p className="meta article-date">{formatDate(item.starts_at)}</p> : result.row.published_at ? <p className="meta article-date">{formatDate(result.row.published_at)}</p> : null}
      {pictures.length ? pictures.map((asset) => (
        <figure key={asset.id}>
          <img className="article-hero-img" src={asset.url} alt={asset.alt || ''} loading="lazy" decoding="async" />
          {asset.caption ? <figcaption>{asset.caption}</figcaption> : null}
        </figure>
      )) : null}
      {result.row.summary ? <p className="lead">{result.row.summary}</p> : null}
      {paragraphs(result.row.body).map((para) => <p key={para.slice(0, 48)}>{para}</p>)}
      {(result.assets || []).filter((asset) => asset.mime_type === 'application/pdf').map((asset) => (
        <p key={asset.id}>
          {asset.url ? <a href={asset.url}>{documentLabel(asset)}</a> : documentLabel(asset)}
        </p>
      ))}
      </article>
    </>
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

  if (live && locale !== 'en' && loaded && !page) return <MissingLanguage />

  const contactBody = page?.body || ''

  return (
    <>
      <PageHeading eyebrow="Visit" title={page?.title || 'Contact'} section="contact" />
      <article className="wrap band measure">
      {live && !loaded ? (
        <div aria-busy="true">
          <LinePlaceholder lines={3} />
        </div>
      ) : contactBody ? (
        <p className="prose">{contactBody}</p>
      ) : live ? (
        <p>This page has not been published.</p>
      ) : (
        <p className="pending">{PENDING}</p>
      )}
      {page?.body || locale === 'en' ? null : <p>The address, telephone, and email have not been approved for this site.</p>}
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
    </>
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
    <>
      <PageHeading eyebrow="Find" title="Search" section="search" />
      <section className="wrap band">
      {live && q && remote === null ? (
        <div aria-busy="true">
          <LinePlaceholder lines={5} />
        </div>
      ) : (
      <>
      <p className="search-count">{q ? `${count} result${count === 1 ? '' : 's'}` : 'Enter a word to search.'}</p>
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
      </>
      )}
      </section>
    </>
  )
}

export function SitemapPage() {
  const { locale } = useParams()
  return (
    <>
      <PageHeading eyebrow="Index" title="Sitemap" section="sitemap" />
      <section className="wrap band">
      <ul className="sitemap-list">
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
    </>
  )
}

export function MissingLanguage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  const name = locale === 'si' ? 'සිංහල' : 'தமிழ்'
  usePageMeta({ title: name, path: pathname, index: false })
  return (
    <>
      <PageHeading title={name} lang={locale} section="about" />
      <section className="wrap band measure" lang={locale}>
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
    </>
  )
}

export function NotFoundPage() {
  const { pathname } = useLocation()
  usePageMeta({ title: 'This page is not available', path: pathname, index: false })
  return (
    <>
      <PageHeading eyebrow="Missing" title="This page is not available" section="about" />
      <div className="wrap band measure">
        <p>
          <Link className="button-primary" to="/en">
            Home
          </Link>
        </p>
      </div>
    </>
  )
}

