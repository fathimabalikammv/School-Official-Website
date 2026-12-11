import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CardPlaceholder, HeroSlider, LinePlaceholder } from '../components/PublicChrome.jsx'
import { SectionHeading } from '../components/Shell.jsx'
import { homeContent } from '../content.js'
import { isLive } from '../env.js'
import { bannerFor } from '../photos.js'
import { contactLines, dashRows, formatDate } from '../present.js'
import { collections } from '../site.js'
import { MissingLanguage } from './Pages.jsx'

function EventDateBadge({ dateStr }) {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return null
  return (
    <div className="date-badge">
      <span className="date-day">{date.getDate()}</span>
      <span className="date-month">{new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)}</span>
    </div>
  )
}

function photo(page, index = 0) {
  const images = (page?.assets || []).filter((asset) => asset.mime_type !== 'application/pdf' && asset.url)
  return images[index] || null
}

function shot(item) {
  return item.cover?.url ? item.cover : null
}

export function HomePage() {
  const { locale } = useParams()
  const live = isLive()
  const [data, setData] = useState(live ? null : { live: false })

  useEffect(() => {
    if (!live) return undefined
    let ignore = false
    homeContent(locale)
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch(() => {
        if (!ignore) setData({ live: true })
      })
    return () => {
      ignore = true
    }
  }, [live, locale])

  const pending = data === null
  const about = data?.about || null
  const vision = data?.vision || null
  const notices = data?.notices || []
  const news = data?.news || []
  const events = data?.events || []
  const gallery = data?.gallery || []
  const downloads = data?.downloads || []
  const facts = data?.facts || []
  const motto = data?.identity?.summary || ''
  const achievements = dashRows(data?.achievements?.body).filter((row) => /^\d{4}$/.test(row.lead))
  const contact = contactLines(data?.contact?.body)
  const empty = !about && !notices.length && !news.length && !events.length && !facts.length
  const mission = vision?.body || ''
  const campus = pending ? bannerFor('about') : photo(about, 1) || photo(about, 0) || bannerFor('about')
  const academicsPhoto = pending ? bannerFor('academics') : photo(data?.academics, 0) || bannerFor('academics')
  const lifePhoto = pending ? bannerFor('student-life') : photo(data?.studentLife, 0) || bannerFor('student-life')
  const ogaPhoto = photo(data?.oga, 0)

  if (!pending && locale !== 'en' && empty) {
    return (
      <>
        <HeroSlider locale={locale} />
        <MissingLanguage />
      </>
    )
  }

  return (
    <>
      <HeroSlider locale={locale} />

      {pending ? (
        <div className="notice-strip" aria-busy="true">
          <div className="wrap notice-strip-inner">
            <span className="notice-strip-label">Latest Notice</span>
            <span className="ph-line notice-ph" />
          </div>
        </div>
      ) : notices[0] ? (
        <div className="notice-strip">
          <div className="wrap notice-strip-inner">
            <span className="notice-strip-label">Latest Notice</span>
            <Link to={`/${locale}/notices/${notices[0].slug}`} className="notice-strip-link">
              <strong>{notices[0].title}</strong>
              {notices[0].published_at ? <span className="meta">{formatDate(notices[0].published_at)}</span> : null}
            </Link>
            <Link to={`/${locale}/notices`} className="notice-strip-more">
              All notices
            </Link>
          </div>
        </div>
      ) : null}

      {pending ? (
        <section className="band stats-band" aria-label="School highlights" aria-busy="true">
          <div className="wrap">
            <div className="stats-grid">
              {Array.from({ length: 4 }, (_, index) => (
                <div className="stat-card ph-stat" key={index}>
                  <span className="ph-line ph-line-short" />
                  <span className="ph-line" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : facts.length ? (
        <section className="band stats-band" aria-label="School highlights">
          <div className="wrap">
            <div className="stats-grid">
              {facts.map((fact) => (
                <div className="stat-card" key={fact.id}>
                  <span className="stat-number" data-count={/^\d+$/.test(fact.value) ? fact.value : undefined}>
                    {fact.value}
                  </span>
                  <span className="stat-label">{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {pending || about ? (
        <section className="band" aria-busy={pending || undefined}>
          <div className="wrap two-col">
            <div className="two-col-text">
              {pending ? (
                <>
                  <SectionHeading eyebrow="The School" title="Welcome" />
                  <LinePlaceholder lines={4} />
                </>
              ) : (
                <>
                  <SectionHeading eyebrow="The School" title={about.title || 'Welcome'} />
                  {about.summary ? <p className="lead">{about.summary}</p> : null}
                  {motto ? <p>Our motto, “{motto}”, is published on the school identity page.</p> : null}
                  <Link className="quiet" to={`/${locale}/about`}>
                    Learn more about us
                  </Link>
                </>
              )}
            </div>
            {campus ? (
              <div className="two-col-image">
                <img src={campus.url} alt={campus.alt || ''} />
                <div className="image-accent" aria-hidden="true" />
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {pending ? (
        <section className="band vm-band" aria-busy="true">
          <div className="wrap">
            <SectionHeading eyebrow="Our Direction" title="Vision and Mission" />
            <div className="vm-grid">
              <div className="vm-card">
                <h3>Our Vision</h3>
                <LinePlaceholder lines={3} />
              </div>
              <div className="vm-card">
                <h3>Our Mission</h3>
                <LinePlaceholder lines={3} />
              </div>
            </div>
          </div>
        </section>
      ) : vision?.summary || mission ? (
        <section className="band vm-band">
          <div className="wrap">
            <SectionHeading eyebrow="Our Direction" title="Vision and Mission" />
            <div className="vm-grid">
              {vision?.summary ? (
                <div className="vm-card">
                  <h3>Our Vision</h3>
                  <p>{vision.summary}</p>
                </div>
              ) : null}
              {mission ? (
                <div className="vm-card">
                  <h3>Our Mission</h3>
                  <p>{mission}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="band" aria-busy={pending || undefined}>
        <div className="wrap">
          <SectionHeading eyebrow="Latest" title="News & Notices" />
          {pending ? (
            <div className="news-grid">
              <div className="news-col">
                <h3 className="col-heading">Latest News</h3>
                <CardPlaceholder count={2} />
              </div>
              <div className="news-col">
                <h3 className="col-heading">Official Notices</h3>
                <LinePlaceholder lines={5} />
              </div>
            </div>
          ) : (
            <div className="news-grid">
              {news.length ? (
                <div className="news-col">
                  <h3 className="col-heading">Latest News</h3>
                  {news.map((item) => (
                    <Link className="news-card" key={item.id} to={`/${locale}/news/${item.slug}`}>
                      {shot(item)?.url ? (
                        <div className="news-card-img">
                          <img src={shot(item).url} alt="" loading="lazy" />
                        </div>
                      ) : null}
                      <div className="news-card-body">
                        {item.content_items?.category ? <span className="news-tag">{item.content_items.category}</span> : null}
                        <strong>{item.title}</strong>
                        {item.published_at ? <span className="meta">{formatDate(item.published_at)}</span> : null}
                      </div>
                    </Link>
                  ))}
                  <Link className="see-all" to={`/${locale}/news`}>
                    All news →
                  </Link>
                </div>
              ) : (
                <div className="news-col">
                  <h3 className="col-heading">Latest News</h3>
                  <p className="empty-block">
                    <strong>There is no news from the past year.</strong>
                    <Link className="meta" to={`/${locale}/news`}>
                      News
                    </Link>
                  </p>
                </div>
              )}
              {notices.length ? (
                <div className="news-col">
                  <h3 className="col-heading">Official Notices</h3>
                  {notices.map((item) => (
                    <Link className="notice-row-card" key={item.id} to={`/${locale}/notices/${item.slug}`}>
                      <div className="notice-row-top">
                        {item.notice_number ? <span className="notice-num">{item.notice_number}</span> : null}
                        {item.published_at ? <span className="meta">{formatDate(item.published_at)}</span> : null}
                      </div>
                      <strong>{item.title}</strong>
                      {item.summary ? <span className="meta">{item.summary}</span> : null}
                    </Link>
                  ))}
                  <Link className="see-all" to={`/${locale}/notices`}>
                    All notices →
                  </Link>
                </div>
              ) : (
                <div className="news-col">
                  <h3 className="col-heading">Official Notices</h3>
                  <p className="empty-block">
                    <strong>{collections.notices.empty}</strong>
                    <span className="meta">
                      <Link to={`/${locale}/archive`}>Archive</Link>
                      {' · '}
                      <Link to={`/${locale}/contact`}>Contact</Link>
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="band events-band" aria-busy={pending || undefined}>
        <div className="wrap">
          <SectionHeading eyebrow="Coming Up" title="Upcoming Events" />
          {pending ? (
            <CardPlaceholder count={3} />
          ) : events.length ? (
            <>
              <div className="events-grid">
                {events.map((event) => (
                  <Link className="event-card" key={event.id} to={`/${locale}/events/${event.slug}`}>
                    <div className="event-card-img">
                      {shot(event)?.url ? <img src={shot(event).url} alt="" loading="lazy" /> : null}
                      <EventDateBadge dateStr={event.content_items?.starts_at || event.when} />
                    </div>
                    <div className="event-card-body">
                      <strong>{event.title}</strong>
                      {event.venue ? <span className="meta">{event.venue}</span> : null}
                      {event.summary ? <p className="event-desc">{event.summary}</p> : null}
                    </div>
                  </Link>
                ))}
              </div>
              <div className="see-all-center">
                <Link className="button-outline dark" to={`/${locale}/events`}>
                  View all events
                </Link>
              </div>
            </>
          ) : (
            <p className="empty-block">
              <strong>{collections.events.empty}</strong>
            </p>
          )}
        </div>
      </section>

      <section className="band" aria-busy={pending || undefined}>
        <div className="wrap">
          <SectionHeading eyebrow="Explore" title="Academics & Student Life" />
          <div className="split split-cards">
            <div className="path-card">
              {academicsPhoto ? <img src={academicsPhoto.url} alt="" /> : null}
              <div className="path-card-body">
                <h3>Academics</h3>
                {pending ? (
                  <LinePlaceholder lines={2} />
                ) : (
                  <p>{data.academics?.summary || 'Grades, mediums, and examinations.'}</p>
                )}
                <Link className="quiet" to={`/${locale}/academics`}>
                  Explore academics →
                </Link>
              </div>
            </div>
            <div className="path-card">
              {lifePhoto ? <img src={lifePhoto.url} alt="" /> : null}
              <div className="path-card-body">
                <h3>Student Life</h3>
                {pending ? (
                  <LinePlaceholder lines={2} />
                ) : (
                  <p>{data.studentLife?.summary || 'Sports, clubs, and school activities.'}</p>
                )}
                <Link className="quiet" to={`/${locale}/student-life`}>
                  Discover student life →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!pending && achievements.length ? (
        <section className="band achievements-band">
          <div className="wrap">
            <SectionHeading eyebrow="Excellence" title="Our Achievements" />
            <div className="achievements-timeline">
              {achievements.map((item) => (
                <div className="achievement-item" key={`${item.lead}-${item.name}`}>
                  {item.lead ? <span className="achievement-year">{item.lead}</span> : null}
                  <div className="achievement-dot" aria-hidden="true" />
                  <div className="achievement-content">
                    <strong>{item.name}</strong>
                    {item.rest ? <p>{item.rest}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {pending ? (
        <section className="band gallery-band" aria-busy="true">
          <div className="wrap">
            <SectionHeading eyebrow="Moments" title="Gallery" />
            <CardPlaceholder count={4} />
          </div>
        </section>
      ) : gallery.length ? (
        <section className="band gallery-band">
          <div className="wrap">
            <SectionHeading eyebrow="Moments" title="Gallery" />
            <div className="gallery-grid">
              {gallery.map((album) => (
                <Link className="gallery-tile" key={album.id} to={`/${locale}/gallery/${album.slug}`}>
                  {shot(album)?.url ? <img src={shot(album).url} alt="" loading="lazy" /> : null}
                  <div className="gallery-overlay">
                    <strong>{album.title}</strong>
                    <span className="meta">{[album.content_items?.category, formatDate(album.content_items?.album_date)].filter(Boolean).join(' · ')}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="see-all-center">
              <Link className="button-outline dark" to={`/${locale}/gallery`}>
                Browse gallery
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {!pending && downloads.length ? (
        <section className="band">
          <div className="wrap measure-wide">
            <SectionHeading eyebrow="Resources" title="Downloads" />
            {downloads.map((row) => (
              <Link className="download-row" key={row.id} to={`/${locale}/downloads/${row.slug}`}>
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
            ))}
            <Link className="see-all" to={`/${locale}/downloads`}>
              All downloads →
            </Link>
          </div>
        </section>
      ) : null}

      {!pending && (data.oga?.summary || data.oga?.body) ? (
        <section className="band oga-band">
          <div className="wrap two-col">
            {ogaPhoto ? (
              <div className="two-col-image">
                <img src={ogaPhoto.url} alt={ogaPhoto.alt || ''} loading="lazy" />
              </div>
            ) : null}
            <div className="two-col-text">
              <SectionHeading eyebrow="Community" title={data.oga.title || "Old Girls' Association"} />
              {data.oga.summary ? <p className="lead">{data.oga.summary}</p> : null}
              {data.oga.body ? <p>{data.oga.body.split('\n\n')[0]}</p> : null}
              <Link className="quiet" to={`/${locale}/community/oga`}>
                Learn more →
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="band contact-strip" aria-busy={pending || undefined}>
        <div className="wrap contact-strip-inner">
          {pending ? (
            <LinePlaceholder lines={1} />
          ) : (
            <p className="contact-strip-text">
              {[contact.address, contact.phone].filter(Boolean).join(' · ') || 'Contact the school'}
            </p>
          )}
          <Link className="button-primary" to={`/${locale}/contact`}>
            Send a message
          </Link>
        </div>
      </section>
    </>
  )
}
