import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SectionHeading } from '../components/Shell.jsx'
import { isLive } from '../env.js'
import { PUBLIC_NAME } from '../site.js'
import {
  IMAGES,
  SCHOOL_FACTS,
  SCHOOL_INFO,
  NEWS,
  NOTICES,
  EVENTS,
  GALLERY_ALBUMS,
  DOWNLOADS,
  ACHIEVEMENTS,
} from '../fakeData.js'
import { MissingLanguage } from './Pages.jsx'
import { usePageMeta } from '../meta.js'

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(date)
}

function EventDateBadge({ dateStr }) {
  const date = new Date(dateStr)
  const day = date.getDate()
  const month = new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)
  return (
    <div className="date-badge">
      <span className="date-day">{day}</span>
      <span className="date-month">{month}</span>
    </div>
  )
}

export function HomePage() {
  const { locale } = useParams()
  usePageMeta({ title: PUBLIC_NAME, description: SCHOOL_INFO.introduction.slice(0, 160), index: true })
  if (!isLive()) return <SampleHome locale={locale || 'en'} />
  return <SampleHome locale={locale || 'en'} />
}

function SampleHome({ locale }) {
  const currentNotice = NOTICES.find((n) => new Date(n.expiry) > new Date())
  return (
    <>
      {/* Hero */}
      <section className="hero-full" aria-label="Welcome">
        <div className="hero-bg" style={{ backgroundImage: `url(${IMAGES.hero})` }}>
          <div className="hero-overlay" />
        </div>
        <div className="hero-content wrap">
          <p className="eyebrow hero-eyebrow" data-anim="fade-up">Welcome to</p>
          <h1 className="display hero-title" data-anim="fade-up" data-delay="0.1">{PUBLIC_NAME}</h1>
          <p className="lead hero-lead" data-anim="fade-up" data-delay="0.2">
            {SCHOOL_INFO.introduction.slice(0, 140)}...
          </p>
          <div className="hero-actions" data-anim="fade-up" data-delay="0.3">
            <Link className="button-primary hero-btn" to={`/${locale}/notices`}>Read Notices</Link>
            <Link className="button-outline hero-btn" to={`/${locale}/about`}>About Our School</Link>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true" data-anim="fade-up" data-delay="0.5">
          <span className="scroll-line" />
        </div>
      </section>

      {/* Current notice bar */}
      {currentNotice && (
        <div className="notice-strip" data-anim="fade-up">
          <div className="wrap notice-strip-inner">
            <span className="notice-strip-label">Latest Notice</span>
            <Link to={`/${locale}/notices/${currentNotice.slug}`} className="notice-strip-link">
              <strong>{currentNotice.title}</strong>
              <span className="meta">{formatDate(currentNotice.date)}</span>
            </Link>
            <Link to={`/${locale}/notices`} className="notice-strip-more">All notices</Link>
          </div>
        </div>
      )}

      {/* Highlights / Stats */}
      <section className="band stats-band" aria-label="School highlights">
        <div className="wrap">
          <div className="stats-grid">
            {SCHOOL_FACTS.map((fact, i) => (
              <div className="stat-card" key={i} data-anim="fade-up" data-delay={i * 0.1}>
                <span className="stat-number" data-count={fact.value}>{fact.value}</span>
                <span className="stat-suffix">{fact.suffix}</span>
                <span className="stat-label">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About intro with image */}
      <section className="band">
        <div className="wrap two-col">
          <div className="two-col-text" data-anim="fade-right">
            <SectionHeading eyebrow="The School" title="Welcome to Fathima Balika" />
            <p className="lead">{SCHOOL_INFO.introduction}</p>
            <p>Our motto, "{SCHOOL_INFO.motto}", reflects our commitment to nurturing young women who excel academically while remaining grounded in faith and service to their community.</p>
            <Link className="quiet" to={`/${locale}/about`}>Learn more about us</Link>
          </div>
          <div className="two-col-image" data-anim="fade-left">
            <img src={IMAGES.campus1} alt="School building" loading="lazy" />
            <div className="image-accent" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="band vm-band">
        <div className="wrap">
          <SectionHeading eyebrow="Our Direction" title="Vision and Mission" />
          <div className="vm-grid">
            <div className="vm-card" data-anim="fade-up">
              <div className="vm-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/></svg>
              </div>
              <h3>Our Vision</h3>
              <p>{SCHOOL_INFO.vision}</p>
            </div>
            <div className="vm-card" data-anim="fade-up" data-delay="0.1">
              <div className="vm-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
              <h3>Our Mission</h3>
              <p>{SCHOOL_INFO.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* News & Notices */}
      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Latest" title="News & Notices" />
          <div className="news-grid">
            <div className="news-col">
              <h3 className="col-heading">Latest News</h3>
              {NEWS.slice(0, 3).map((item, i) => (
                <Link className="news-card" key={item.id} to={`/${locale}/news/${item.slug}`} data-anim="fade-up" data-delay={i * 0.08}>
                  <div className="news-card-img">
                    <img src={IMAGES[item.image]} alt="" loading="lazy" />
                  </div>
                  <div className="news-card-body">
                    <span className="news-tag">{item.category}</span>
                    <strong>{item.title}</strong>
                    <span className="meta">{formatDate(item.date)}</span>
                  </div>
                </Link>
              ))}
              <Link className="see-all" to={`/${locale}/news`}>All news →</Link>
            </div>
            <div className="news-col">
              <h3 className="col-heading">Official Notices</h3>
              {NOTICES.slice(0, 4).map((item, i) => (
                <Link className="notice-row-card" key={item.id} to={`/${locale}/notices/${item.slug}`} data-anim="fade-up" data-delay={i * 0.08}>
                  <div className="notice-row-top">
                    <span className="notice-num">{item.noticeNumber}</span>
                    <span className="meta">{formatDate(item.date)}</span>
                  </div>
                  <strong>{item.title}</strong>
                  <span className="meta notice-langs">Available in: {item.languages.join(' · ')}</span>
                </Link>
              ))}
              <Link className="see-all" to={`/${locale}/notices`}>All notices →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="band events-band">
        <div className="wrap">
          <SectionHeading eyebrow="Coming Up" title="Upcoming Events" />
          <div className="events-grid">
            {EVENTS.map((event, i) => (
              <Link className="event-card" key={event.id} to={`/${locale}/events/${event.slug}`} data-anim="fade-up" data-delay={i * 0.1}>
                <div className="event-card-img">
                  <img src={IMAGES[event.image]} alt="" loading="lazy" />
                  <EventDateBadge dateStr={event.start} />
                </div>
                <div className="event-card-body">
                  <strong>{event.title}</strong>
                  <span className="meta">{event.venue}</span>
                  <p className="event-desc">{event.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="see-all-center">
            <Link className="button-outline" to={`/${locale}/events`}>View all events</Link>
          </div>
        </div>
      </section>

      {/* Academics & Student Life */}
      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Explore" title="Academics & Student Life" />
          <div className="split split-cards">
            <div className="path-card" data-anim="fade-right">
              <img src={IMAGES.science} alt="" loading="lazy" />
              <div className="path-card-body">
                <h3>Academics</h3>
                <p>From primary foundations to Advanced Level, we offer a rich curriculum in Sinhala, Tamil, and English mediums with a 92% O/L pass rate.</p>
                <Link className="quiet" to={`/${locale}/academics`}>Explore academics →</Link>
              </div>
            </div>
            <div className="path-card" data-anim="fade-left">
              <img src={IMAGES.sports} alt="" loading="lazy" />
              <div className="path-card-body">
                <h3>Student Life</h3>
                <p>23 clubs and societies, 6 sports, annual cultural shows, science fairs, and community service projects that shape well-rounded young women.</p>
                <Link className="quiet" to={`/${locale}/student-life`}>Discover student life →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="band achievements-band">
        <div className="wrap">
          <SectionHeading eyebrow="Excellence" title="Our Achievements" />
          <div className="achievements-timeline">
            {ACHIEVEMENTS.map((item, i) => (
              <div className="achievement-item" key={i} data-anim="fade-up" data-delay={i * 0.06}>
                <span className="achievement-year">{item.year}</span>
                <div className="achievement-dot" aria-hidden="true" />
                <div className="achievement-content">
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="band gallery-band">
        <div className="wrap">
          <SectionHeading eyebrow="Moments" title="Gallery" />
          <div className="gallery-grid">
            {GALLERY_ALBUMS.slice(0, 4).map((album, i) => (
              <Link className="gallery-tile" key={album.id} to={`/${locale}/gallery/${album.slug}`} data-anim="fade-up" data-delay={i * 0.1}>
                <img src={IMAGES[album.cover]} alt={album.title} loading="lazy" />
                <div className="gallery-overlay">
                  <strong>{album.title}</strong>
                  <span className="meta">{album.category} · {formatDate(album.date)}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="see-all-center">
            <Link className="button-outline" to={`/${locale}/gallery`}>Browse gallery</Link>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="band">
        <div className="wrap measure-wide">
          <SectionHeading eyebrow="Resources" title="Downloads" />
          {DOWNLOADS.slice(0, 4).map((dl, i) => (
            <Link className="download-row" key={i} to={`/${locale}/downloads`} data-anim="fade-up" data-delay={i * 0.05}>
              <div className="download-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg>
              </div>
              <div className="download-info">
                <strong>{dl.title}</strong>
                <span className="meta">{formatDate(dl.date)} · {dl.language} · {dl.type} · {dl.size}</span>
              </div>
            </Link>
          ))}
          <Link className="see-all" to={`/${locale}/downloads`}>All downloads →</Link>
        </div>
      </section>

      {/* OGA teaser */}
      <section className="band oga-band">
        <div className="wrap two-col">
          <div className="two-col-image" data-anim="fade-right">
            <img src={IMAGES.graduation2} alt="Graduates" loading="lazy" />
          </div>
          <div className="two-col-text" data-anim="fade-left">
            <SectionHeading eyebrow="Community" title="Old Girls' Association" />
            <p className="lead">Founded in 1988, our Old Girls' Association connects over 600 alumnae who carry the values of Fathima Balika into the world.</p>
            <p>From mentorship to scholarships to funding the new computer lab, our past pupils remain an vital part of our school community.</p>
            <Link className="quiet" to={`/${locale}/community/oga`}>Learn more →</Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="band contact-cta-band">
        <div className="wrap measure center-text" data-anim="fade-up">
          <SectionHeading eyebrow="Get in Touch" title="Contact the School" />
          <p className="lead">{SCHOOL_INFO.address}</p>
          <p className="contact-info-line">{SCHOOL_INFO.phone} · {SCHOOL_INFO.email}</p>
          <p>{SCHOOL_INFO.hours}</p>
          <div className="see-all-center">
            <Link className="button-primary" to={`/${locale}/contact`}>Send a message</Link>
          </div>
        </div>
      </section>
    </>
  )
}
