import { useEffect, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/Shell.jsx'
import {
  formatBytes,
  languageLabel,
  publicHref,
  publishedItem,
  publishedList,
  publishedPage,
  searchContent,
  sendInquiry,
  slotByPublicPath,
} from '../content.js'
import { usePageMeta } from '../meta.js'
import { isLive } from '../env.js'
import { PENDING, collections, pageByPath, textPages } from '../site.js'
import {
  IMAGES,
  PAGE_CONTENT,
  SCHOOL_INFO,
  PRINCIPAL_MESSAGE,
  SCHOOL_FACTS,
  STAFF,
  NEWS,
  NOTICES,
  EVENTS,
  PAST_EVENTS,
  GALLERY_ALBUMS,
  DOWNLOADS,
  ACHIEVEMENTS,
  SPORTS,
  CLUBS,
  GRADES,
  SUBJECTS,
  MEDIUMS,
  OGA,
  DEVELOPMENT,
} from '../fakeData.js'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(date)
}

function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(date)
}

function imgByName(name) {
  return IMAGES[name] || IMAGES.campus1
}

export function TextPage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  const path = pathname.replace(new RegExp(`^/${locale}/`), '').replace(/\/$/, '')
  const resolved = pageByPath(path)
  const slot = slotByPublicPath(path)

  const content = getPageContent(path)
  usePageMeta({
    title: content?.title || resolved?.title || 'Page',
    description: content?.body?.slice(0, 160) || '',
    path: pathname,
    index: Boolean(resolved),
  })

  if (!resolved) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This page is not available</h1>
        <p><Link to={`/${locale}`}>Home</Link></p>
      </div>
    )
  }

  return <RenderTextPage path={path} resolved={resolved} content={content} locale={locale} />
}

function getPageContent(path) {
  const key = path.replace(/-/g, '').replace(/\//g, '')
  const map = {
    about: PAGE_CONTENT.about,
    'about/history': PAGE_CONTENT.history,
    'about/vision': PAGE_CONTENT.vision,
    'about/principal': PAGE_CONTENT.principal,
    'about/identity': PAGE_CONTENT.identity,
    academics: PAGE_CONTENT.academics,
    'academics/grades': null,
    'academics/mediums': null,
    'academics/examinations': null,
    'academics/resources': PAGE_CONTENT.resources,
    'student-life': PAGE_CONTENT.studentLife,
    'student-life/sports': null,
    'student-life/clubs': null,
    'student-life/achievements': null,
    'student-life/activities': PAGE_CONTENT.activities,
    community: PAGE_CONTENT.community,
    'community/staff': PAGE_CONTENT.staff,
    'community/oga': null,
    'community/development': PAGE_CONTENT.development,
    privacy: PAGE_CONTENT.privacy,
    contact: PAGE_CONTENT.contact,
  }
  return map[path] || null
}

function RenderTextPage({ path, resolved, content, locale }) {
  // Vision page
  if (path === 'about/vision') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <div className="vm-grid vm-grid-full">
          <div className="vm-card" data-anim="fade-up">
            <h3>Our Vision</h3>
            <p className="lead">{SCHOOL_INFO.vision}</p>
          </div>
          <div className="vm-card" data-anim="fade-up" data-delay="0.1">
            <h3>Our Mission</h3>
            <p className="lead">{SCHOOL_INFO.mission}</p>
          </div>
        </div>
        <section className="motto-section" data-anim="fade-up">
          <p className="motto-label">Our Motto</p>
          <p className="motto-text">{SCHOOL_INFO.motto}</p>
        </section>
      </article>
    )
  }

  // Principal's message
  if (path === 'about/principal') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <div className="principal-layout">
          <div className="principal-photo" data-anim="fade-right">
            <img src={IMAGES.principal} alt={PRINCIPAL_MESSAGE.name} loading="lazy" />
            <p className="principal-name">{PRINCIPAL_MESSAGE.name}</p>
            <p className="principal-title">{PRINCIPAL_MESSAGE.title}</p>
          </div>
          <div className="principal-message" data-anim="fade-left">
            {PRINCIPAL_MESSAGE.message.split('\n\n').map((para, i) => (
              <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    )
  }

  // History page
  if (path === 'about/history') {
    const historyContent = PAGE_CONTENT.history.body
    const parts = historyContent.split('\n\n')
    const intro = parts[0]
    const milestonesStart = parts.findIndex((p) => p.includes('1983 - School established'))
    const introText = parts.slice(0, milestonesStart).join('\n\n')
    const milestoneLines = parts.slice(milestonesStart).filter((p) => p.match(/^\d{4}/))
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <div className="two-col">
          <div className="two-col-text" data-anim="fade-right">
            {introText.split('\n\n').map((para, i) => (
              <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
            ))}
          </div>
          <div className="two-col-image" data-anim="fade-left">
            <img src={IMAGES.campus2} alt="School building" loading="lazy" />
          </div>
        </div>
        <h2 className="section-subtitle" data-anim="fade-up">Key Milestones</h2>
        <div className="timeline">
          {milestoneLines.map((line, i) => {
            const [year, ...rest] = line.split(' - ')
            return (
              <div className="timeline-item" key={i} data-anim="fade-up" data-delay={i * 0.05}>
                <span className="timeline-year">{year.trim()}</span>
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  <p>{rest.join(' - ').trim()}</p>
                </div>
              </div>
            )
          })}
        </div>
      </article>
    )
  }

  // Academics overview
  if (path === 'academics') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        {PAGE_CONTENT.academics.body.split('\n\n').map((para, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
        ))}
        <div className="stat-row" data-anim="fade-up">
          {SCHOOL_FACTS.slice(0, 3).map((fact, i) => (
            <div className="stat-mini" key={i}>
              <span className="stat-mini-num" data-count={fact.value}>{fact.value}</span>
              <span className="stat-mini-label">{fact.label}</span>
            </div>
          ))}
        </div>
        <div className="link-cards" data-anim="fade-up">
          <Link className="link-card" to={`/${locale}/academics/grades`}>
            <strong>Grades & Subjects</strong>
            <span>What we teach at each level</span>
          </Link>
          <Link className="link-card" to={`/${locale}/academics/mediums`}>
            <strong>Language Mediums</strong>
            <span>Sinhala, Tamil & English instruction</span>
          </Link>
          <Link className="link-card" to={`/${locale}/academics/examinations`}>
            <strong>Examinations</strong>
            <span>O/L and A/L information</span>
          </Link>
          <Link className="link-card" to={`/${locale}/academics/resources`}>
            <strong>Learning Resources</strong>
            <span>Library, labs & facilities</span>
          </Link>
        </div>
      </article>
    )
  }

  // Grades and subjects
  if (path === 'academics/grades') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">Our academic programme spans from Grade 1 to Advanced Level, following the Sri Lankan national curriculum.</p>
        <div className="grades-grid">
          {GRADES.map((g, i) => (
            <div className="grade-card" key={i} data-anim="fade-up" data-delay={i * 0.1}>
              <span className="grade-badge">{g.grade}</span>
              <h3>{g.title}</h3>
              <p>{g.detail}</p>
            </div>
          ))}
        </div>
        <h2 className="section-subtitle" data-anim="fade-up">Subjects by Level</h2>
        <div className="subjects-grid">
          <div className="subject-block" data-anim="fade-up">
            <h3>Primary (Grades 1-5)</h3>
            <ul className="subject-list">
              {SUBJECTS.primary.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div className="subject-block" data-anim="fade-up" data-delay="0.1">
            <h3>Junior Secondary (Grades 6-9)</h3>
            <ul className="subject-list">
              {SUBJECTS.junior.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div className="subject-block" data-anim="fade-up" data-delay="0.2">
            <h3>O/L (Grades 10-11)</h3>
            <ul className="subject-list">
              {SUBJECTS.ol.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          {Object.entries(SUBJECTS.al).map(([stream, subjects], i) => (
            <div className="subject-block" key={stream} data-anim="fade-up" data-delay={0.3 + i * 0.1}>
              <h3>A/L — {stream}</h3>
              <ul className="subject-list">
                {subjects.map((s, j) => <li key={j}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </article>
    )
  }

  // Mediums
  if (path === 'academics/mediums') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">We offer instruction in three language mediums to serve our diverse student community.</p>
        <div className="mediums-grid">
          {MEDIUMS.map((m, i) => (
            <div className="medium-card" key={i} data-anim="fade-up" data-delay={i * 0.1}>
              <h3>{m.medium}</h3>
              <span className="medium-grades">{m.grades}</span>
              <p>{m.note}</p>
            </div>
          ))}
        </div>
      </article>
    )
  }

  // Examinations
  if (path === 'academics/examinations') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">Our students prepare for national examinations with dedicated teachers and structured support.</p>
        <div className="exam-grid">
          <div className="exam-card" data-anim="fade-up">
            <h3>GCE Ordinary Level (O/L)</h3>
            <p>Students sit the O/L examination at the end of Grade 11. Our 2025 pass rate was 92%, with 12 students achieving 9 A grades and 28 achieving 8 or more A grades.</p>
            <p>Core subjects: First Language, English, Mathematics, Science, Religion. Optional subjects include Commerce, ICT, Art, and more.</p>
          </div>
          <div className="exam-card" data-anim="fade-up" data-delay="0.1">
            <h3>GCE Advanced Level (A/L)</h3>
            <p>Students sit the A/L examination at the end of Grade 13 in one of three streams: Physical Science, Biological Science, or Commerce.</p>
            <p>Our A/L students have progressed to universities in medicine, engineering, commerce, and the arts. Two students were recognised as zonal best in 2024.</p>
          </div>
          <div className="exam-card" data-anim="fade-up" data-delay="0.2">
            <h3>Grade 5 Scholarship Examination</h3>
            <p>Grade 5 students may sit the national scholarship examination. We provide extra coaching and support for interested students.</p>
            <p>An annual awards ceremony recognises our scholarship students' achievements.</p>
          </div>
        </div>
        <div className="info-box" data-anim="fade-up">
          <p>Examination schedules and results are published as official notices. Please check the <Link to={`/${locale}/notices`}>notices page</Link> for the latest timetables.</p>
        </div>
      </article>
    )
  }

  // Student life overview
  if (path === 'student-life') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        {PAGE_CONTENT.studentLife.body.split('\n\n').map((para, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
        ))}
        <div className="link-cards" data-anim="fade-up">
          <Link className="link-card" to={`/${locale}/student-life/sports`}>
            <strong>Sports</strong>
            <span>6 sports across all age groups</span>
          </Link>
          <Link className="link-card" to={`/${locale}/student-life/clubs`}>
            <strong>Clubs & Societies</strong>
            <span>12 active clubs to join</span>
          </Link>
          <Link className="link-card" to={`/${locale}/student-life/achievements`}>
            <strong>Achievements</strong>
            <span>Awards and recognition</span>
          </Link>
          <Link className="link-card" to={`/${locale}/student-life/activities`}>
            <strong>Activities</strong>
            <span>Events throughout the year</span>
          </Link>
        </div>
      </article>
    )
  }

  // Sports
  if (path === 'student-life/sports') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">Sports are an essential part of life at Fathima Balika. We offer six sports with dedicated coaches and facilities.</p>
        <div className="sports-grid">
          {SPORTS.map((sport, i) => (
            <div className="sport-card" key={i} data-anim="fade-up" data-delay={i * 0.08}>
              <h3>{sport.name}</h3>
              <p>{sport.description}</p>
            </div>
          ))}
        </div>
        <div className="two-col" data-anim="fade-up">
          <img className="rounded-img" src={IMAGES.sports2} alt="Athletics" loading="lazy" />
          <img className="rounded-img" src={IMAGES.sports3} alt="Running" loading="lazy" />
        </div>
      </article>
    )
  }

  // Clubs
  if (path === 'student-life/clubs') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">With 12 active clubs and societies, every student can find her passion and develop new skills.</p>
        <div className="clubs-grid">
          {CLUBS.map((club, i) => (
            <div className="club-card" key={i} data-anim="fade-up" data-delay={i * 0.05}>
              <h3>{club.name}</h3>
              <p>{club.description}</p>
            </div>
          ))}
        </div>
      </article>
    )
  }

  // Achievements
  if (path === 'student-life/achievements') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">We celebrate the achievements of our students in academics, sports, arts, and community service.</p>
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
      </article>
    )
  }

  // Staff directory
  if (path === 'community/staff') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">{PAGE_CONTENT.staff.body}</p>
        <div className="staff-grid">
          {STAFF.map((member, i) => (
            <div className="staff-card" key={i} data-anim="fade-up" data-delay={i * 0.04}>
              <div className="staff-avatar" aria-hidden="true">
                {member.name.split(' ').slice(-2).map((n) => n[0]).join('')}
              </div>
              <strong>{member.name}</strong>
              <span className="staff-role">{member.role}</span>
              <span className="staff-subject">{member.subject}</span>
            </div>
          ))}
        </div>
      </article>
    )
  }

  // OGA
  if (path === 'community/oga') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{OGA.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <div className="two-col">
          <div className="two-col-text" data-anim="fade-right">
            {OGA.description.split('\n\n').map((para, i) => (
              <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
            ))}
            <p className="info-box">{OGA.contact}</p>
          </div>
          <div className="two-col-image" data-anim="fade-left">
            <img src={IMAGES.graduation} alt="Graduation" loading="lazy" />
          </div>
        </div>
        <div className="stat-row" data-anim="fade-up">
          <div className="stat-mini">
            <span className="stat-mini-num">600+</span>
            <span className="stat-mini-label">Members</span>
          </div>
          <div className="stat-mini">
            <span className="stat-mini-num">{OGA.established}</span>
            <span className="stat-mini-label">Established</span>
          </div>
          <div className="stat-mini">
            <span className="stat-mini-num">2</span>
            <span className="stat-mini-label">Meetings per year</span>
          </div>
        </div>
      </article>
    )
  }

  // School development
  if (path === 'community/development') {
    return (
      <article className="wrap band">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        <p className="lead">{PAGE_CONTENT.development.body}</p>
        <div className="dev-list">
          {DEVELOPMENT.map((proj, i) => (
            <div className="dev-item" key={i} data-anim="fade-up" data-delay={i * 0.08}>
              <div className="dev-status-wrap">
                <span className={`dev-status dev-status--${proj.status.toLowerCase().replace(/\s/g, '-')}`}>{proj.status}</span>
              </div>
              <div className="dev-body">
                <h3>{proj.title}</h3>
                <p>{proj.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    )
  }

  // Contact page
  if (path === 'contact') {
    return <ContactContent locale={locale} resolved={resolved} />
  }

  // Privacy
  if (path === 'privacy') {
    return (
      <article className="wrap band measure">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{resolved.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        {PAGE_CONTENT.privacy.body.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </article>
    )
  }

  // Generic text page
  if (content) {
    return (
      <article className="wrap band measure">
        <p className="eyebrow">{resolved.group}</p>
        <h1 className="page-title">{content.title}</h1>
        <hr className="gold-rule" aria-hidden="true" />
        {content.body.split('\n\n').map((para, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>{para}</p>
        ))}
      </article>
    )
  }

  // Fallback
  return (
    <article className="wrap band measure">
      <p className="eyebrow">{resolved.group}</p>
      <h1 className="page-title">{resolved.title}</h1>
      <hr className="gold-rule" aria-hidden="true" />
      <p className="pending">{PENDING}</p>
    </article>
  )
}

function ContactContent({ locale, resolved }) {
  const [sent, setSent] = useState('')
  const live = isLive()

  async function onSubmit(event) {
    event.preventDefault()
    if (!live) {
      setSent('In this demo, the form is not connected. Nothing was sent.')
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
    setSent(result.error ? 'The message could not be sent.' : 'The message was sent. We will respond soon.')
  }

  return (
    <article className="wrap band">
      <p className="eyebrow">{resolved.group}</p>
      <h1 className="page-title">{resolved.title}</h1>
      <hr className="gold-rule" aria-hidden="true" />
      <div className="contact-layout">
        <div className="contact-details" data-anim="fade-right">
          <h3>School Details</h3>
          <div className="contact-detail-item">
            <span className="contact-detail-label">Address</span>
            <p>{SCHOOL_INFO.address}</p>
          </div>
          <div className="contact-detail-item">
            <span className="contact-detail-label">Telephone</span>
            <p>{SCHOOL_INFO.phone}</p>
          </div>
          <div className="contact-detail-item">
            <span className="contact-detail-label">Email</span>
            <p>{SCHOOL_INFO.email}</p>
          </div>
          <div className="contact-detail-item">
            <span className="contact-detail-label">Office Hours</span>
            <p>{SCHOOL_INFO.hours}</p>
          </div>
        </div>
        <div className="contact-form-wrap" data-anim="fade-left">
          <h3>Send a Message</h3>
          <form className="notice-form contact-form" onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Message
              <textarea name="message" required />
            </label>
            <label className="hp">
              Company
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
            <button className="button-primary" type="submit">Send message</button>
            {sent ? <p role="status" className="form-status">{sent}</p> : null}
          </form>
        </div>
      </div>
    </article>
  )
}

// Collection pages (news, notices, events, gallery, downloads, archive)
export function CollectionPage({ kind }) {
  const { locale } = useParams()
  const info = collections[kind]

  usePageMeta({ title: info.title, description: '', index: true })

  if (kind === 'news') return <NewsList locale={locale} />
  if (kind === 'notices') return <NoticesList locale={locale} />
  if (kind === 'downloads') return <DownloadsList locale={locale} />
  if (kind === 'archive') return <ArchiveList locale={locale} />
  if (kind === 'events') return <EventsList locale={locale} />
  if (kind === 'calendar') return <CalendarList locale={locale} />
  if (kind === 'past') return <PastEventsList locale={locale} />
  if (kind === 'gallery') return <GalleryList locale={locale} />

  return (
    <section className="wrap band">
      <SectionHeading title={info.title} />
      <p>{info.empty}</p>
    </section>
  )
}

function NewsList({ locale }) {
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Stories" title="News" />
      <div className="news-grid-full">
        {NEWS.map((item, i) => (
          <Link className="news-card-lg" key={item.id} to={`/${locale}/news/${item.slug}`} data-anim="fade-up" data-delay={i * 0.06}>
            <div className="news-card-lg-img">
              <img src={imgByName(item.image)} alt="" loading="lazy" />
              <span className="news-tag">{item.category}</span>
            </div>
            <div className="news-card-lg-body">
              <strong>{item.title}</strong>
              <span className="meta">{formatDate(item.date)}</span>
              <p>{item.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function NoticesList({ locale }) {
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Official" title="Notices" />
      <div className="notices-list">
        {NOTICES.map((item, i) => (
          <Link className="notice-card" key={item.id} to={`/${locale}/notices/${item.slug}`} data-anim="fade-up" data-delay={i * 0.06}>
            <div className="notice-card-header">
              <span className="notice-num">{item.noticeNumber}</span>
              <span className="notice-cat">{item.category}</span>
            </div>
            <strong>{item.title}</strong>
            <p>{item.summary}</p>
            <div className="notice-card-footer">
              <span className="meta">Published: {formatDate(item.date)}</span>
              <span className="meta">Expires: {formatDate(item.expiry)}</span>
              <span className="notice-langs">Available in: {item.languages.join(' · ')}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function DownloadsList({ locale }) {
  return (
    <section className="wrap band measure-wide">
      <SectionHeading eyebrow="Resources" title="Downloads" />
      <p className="lead">Circulars, forms, schedules, and reports available for download. All files are in PDF format.</p>
      {DOWNLOADS.map((dl, i) => (
        <Link className="download-row" key={i} to={`/${locale}/downloads/${dl.slug}`} data-anim="fade-up" data-delay={i * 0.04}>
          <div className="download-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg>
          </div>
          <div className="download-info">
            <strong>{dl.title}</strong>
            <span className="meta">{formatDate(dl.date)} · {dl.language} · {dl.type} · {dl.size}</span>
          </div>
        </Link>
      ))}
    </section>
  )
}

function ArchiveList({ locale }) {
  const expired = NOTICES.filter((n) => new Date(n.expiry) <= new Date())
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Records" title="Archive" />
      {expired.length === 0 ? (
        <p className="empty-block"><strong>The archive is currently empty. All notices are still active.</strong></p>
      ) : (
        <div className="notices-list">
          {expired.map((item, i) => (
            <Link className="notice-card" key={item.id} to={`/${locale}/notices/${item.slug}`} data-anim="fade-up" data-delay={i * 0.06}>
              <strong>{item.title}</strong>
              <span className="meta">Expired: {formatDate(item.expiry)}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

function EventsList({ locale }) {
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Coming Up" title="Upcoming Events" />
      <div className="events-grid">
        {EVENTS.map((event, i) => (
          <Link className="event-card" key={event.id} to={`/${locale}/events/${event.slug}`} data-anim="fade-up" data-delay={i * 0.1}>
            <div className="event-card-img">
              <img src={imgByName(event.image)} alt="" loading="lazy" />
            </div>
            <div className="event-card-body">
              <strong>{event.title}</strong>
              <span className="meta">{formatDate(event.start)}</span>
              <span className="meta">{event.venue}</span>
              <p className="event-desc">{event.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function CalendarList({ locale }) {
  const allEvents = [...EVENTS, ...PAST_EVENTS].sort((a, b) => new Date(a.start) - new Date(b.start))
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Schedule" title="School Calendar" />
      <div className="calendar-list">
        {allEvents.map((event, i) => {
          const date = new Date(event.start)
          const isPast = date < new Date()
          return (
            <Link className="calendar-row" key={i} to={`/${locale}/events/${event.slug}`} data-anim="fade-up" data-delay={i * 0.04}>
              <div className={`calendar-date ${isPast ? 'calendar-date-past' : ''}`}>
                <span className="calendar-day">{date.getDate()}</span>
                <span className="calendar-month">{new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)}</span>
              </div>
              <div className="calendar-info">
                <strong>{event.title}</strong>
                <span className="meta">{event.venue} · {formatDate(event.start)}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function PastEventsList({ locale }) {
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="History" title="Past Events" />
      <div className="events-grid">
        {PAST_EVENTS.map((event, i) => (
          <div className="event-card past-event" key={i} data-anim="fade-up" data-delay={i * 0.1}>
            <div className="event-card-body">
              <strong>{event.title}</strong>
              <span className="meta">{formatDate(event.start)}</span>
              <span className="meta">{event.venue}</span>
              <p className="event-desc">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function GalleryList({ locale }) {
  return (
    <section className="wrap band">
      <SectionHeading eyebrow="Moments" title="Gallery" />
      <div className="gallery-albums-grid">
        {GALLERY_ALBUMS.map((album, i) => (
          <Link className="gallery-tile-lg" key={album.id} to={`/${locale}/gallery/${album.slug}`} data-anim="fade-up" data-delay={i * 0.08}>
            <img src={imgByName(album.cover)} alt={album.title} loading="lazy" />
            <div className="gallery-overlay-lg">
              <strong>{album.title}</strong>
              <span className="meta">{album.category} · {formatDate(album.date)}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Item pages (individual news, notice, event, gallery album)
export function ItemPage({ type, label }) {
  const { locale, slug } = useParams()
  const { pathname } = useLocation()

  if (type === 'news') return <NewsItem locale={locale} slug={slug} pathname={pathname} />
  if (type === 'notice') return <NoticeItem locale={locale} slug={slug} pathname={pathname} />
  if (type === 'event') return <EventItem locale={locale} slug={slug} pathname={pathname} />
  if (type === 'gallery') return <GalleryItem locale={locale} slug={slug} pathname={pathname} />
  if (type === 'download') return <DownloadItem locale={locale} slug={slug} pathname={pathname} />

  return (
    <div className="wrap band measure">
      <h1 className="page-title">This {label} is not available</h1>
      <p><Link to={`/${locale}`}>Home</Link></p>
    </div>
  )
}

function NewsItem({ locale, slug, pathname }) {
  const item = NEWS.find((n) => n.slug === slug)
  usePageMeta({
    title: item?.title || 'News',
    description: item?.summary || '',
    path: pathname,
    index: Boolean(item),
  })

  if (!item) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This news item is not available</h1>
        <p><Link to={`/${locale}/news`}>All news</Link></p>
      </div>
    )
  }

  return (
    <article className="wrap band measure-wide">
      <p className="eyebrow">{item.category}</p>
      <h1 className="page-title">{item.title}</h1>
      <span className="meta article-date">{formatDate(item.date)}</span>
      <hr className="gold-rule" aria-hidden="true" />
      <img className="article-hero-img" src={imgByName(item.image)} alt="" loading="lazy" />
      {item.summary ? <p className="lead">{item.summary}</p> : null}
      {item.body.split('\n\n').map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      <p className="article-langs">Available in: {item.languages.join(' · ')}</p>
      <p><Link to={`/${locale}/news`}>← All news</Link></p>
    </article>
  )
}

function NoticeItem({ locale, slug, pathname }) {
  const item = NOTICES.find((n) => n.slug === slug)
  usePageMeta({
    title: item?.title || 'Notice',
    description: item?.summary || '',
    path: pathname,
    index: Boolean(item),
  })

  if (!item) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This notice is not available</h1>
        <p><Link to={`/${locale}/notices`}>All notices</Link></p>
      </div>
    )
  }

  return (
    <article className="wrap band measure">
      <p className="eyebrow">Official Notice</p>
      <h1 className="page-title">{item.title}</h1>
      <div className="notice-meta-bar">
        <span className="meta">Published: {formatDate(item.date)}</span>
        <span className="meta">Expires: {formatDate(item.expiry)}</span>
        <span className="meta">Reference: {item.noticeNumber}</span>
      </div>
      <hr className="gold-rule" aria-hidden="true" />
      {item.summary ? <p className="lead">{item.summary}</p> : null}
      {item.body.split('\n\n').map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      {item.file && (
        <div className="notice-file-box">
          <div className="download-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg>
          </div>
          <div>
            <strong>{item.file.name}</strong>
            <span className="meta">{item.file.type} · {item.file.size}</span>
          </div>
        </div>
      )}
      <p className="notice-langs">Available in: {item.languages.join(' · ')}</p>
      <p><Link to={`/${locale}/notices`}>← All notices</Link></p>
    </article>
  )
}

function EventItem({ locale, slug, pathname }) {
  const event = [...EVENTS, ...PAST_EVENTS].find((e) => e.slug === slug)
  usePageMeta({
    title: event?.title || 'Event',
    description: event?.description || '',
    path: pathname,
    index: Boolean(event),
  })

  if (!event) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This event is not available</h1>
        <p><Link to={`/${locale}/events`}>All events</Link></p>
      </div>
    )
  }

  const isPast = new Date(event.start) < new Date()

  return (
    <article className="wrap band measure-wide">
      <p className="eyebrow">{isPast ? 'Past Event' : 'Upcoming Event'}</p>
      <h1 className="page-title">{event.title}</h1>
      <div className="notice-meta-bar">
        <span className="meta">{formatDate(event.start)}</span>
        <span className="meta">{event.venue}</span>
      </div>
      <hr className="gold-rule" aria-hidden="true" />
      {event.image && <img className="article-hero-img" src={imgByName(event.image)} alt="" loading="lazy" />}
      <p className="lead">{event.description}</p>
      <p><Link to={`/${locale}/events`}>← All events</Link></p>
    </article>
  )
}

function GalleryItem({ locale, slug, pathname }) {
  const album = GALLERY_ALBUMS.find((a) => a.slug === slug)
  usePageMeta({
    title: album?.title || 'Gallery',
    description: '',
    path: pathname,
    index: Boolean(album),
  })

  if (!album) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This album is not available</h1>
        <p><Link to={`/${locale}/gallery`}>All albums</Link></p>
      </div>
    )
  }

  return (
    <article className="wrap band">
      <p className="eyebrow">{album.category}</p>
      <h1 className="page-title">{album.title}</h1>
      <span className="meta">{formatDate(album.date)}</span>
      <hr className="gold-rule" aria-hidden="true" />
      <div className="gallery-masonry">
        {album.images.map((img, i) => (
          <figure className="gallery-figure" key={i} data-anim="fade-up" data-delay={i * 0.08}>
            <img src={imgByName(img.src)} alt={img.caption} loading="lazy" />
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p><Link to={`/${locale}/gallery`}>← All albums</Link></p>
    </article>
  )
}

function DownloadItem({ locale, slug, pathname }) {
  const dl = DOWNLOADS.find((d) => d.slug === slug)
  usePageMeta({
    title: dl?.title || 'Download',
    description: '',
    path: pathname,
    index: Boolean(dl),
  })

  if (!dl) {
    return (
      <div className="wrap band measure">
        <h1 className="page-title">This download is not available</h1>
        <p><Link to={`/${locale}/downloads`}>All downloads</Link></p>
      </div>
    )
  }

  return (
    <article className="wrap band measure">
      <p className="eyebrow">Download</p>
      <h1 className="page-title">{dl.title}</h1>
      <div className="notice-meta-bar">
        <span className="meta">{formatDate(dl.date)}</span>
        <span className="meta">{dl.language}</span>
        <span className="meta">{dl.type} · {dl.size}</span>
      </div>
      <hr className="gold-rule" aria-hidden="true" />
      <div className="notice-file-box">
        <div className="download-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg>
        </div>
        <div>
          <strong>{dl.title}</strong>
          <span className="meta">{dl.type} · {dl.size} · {dl.language}</span>
        </div>
      </div>
      <p><Link to={`/${locale}/downloads`}>← All downloads</Link></p>
    </article>
  )
}

export function ContactPage() {
  const { locale } = useParams()
  const { pathname } = useLocation()
  usePageMeta({ title: 'Contact', description: '', path: pathname, index: true })
  return <ContactContent locale={locale} resolved={{ group: 'Visit', title: 'Contact' }} />
}

export function SearchPage() {
  const { locale } = useParams()
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() || ''
  const [remote, setRemote] = useState(null)
  const live = isLive()

  usePageMeta({ title: 'Search', description: '', index: false })

  useEffect(() => {
    if (!live) return undefined
    let ignore = false
    searchContent(locale, q).then((result) => {
      if (!ignore) setRemote(result)
    })
    return () => { ignore = true }
  }, [live, locale, q])

  const localResults = []
  if (q) {
    const lower = q.toLowerCase()
    NEWS.forEach((n) => { if (n.title.toLowerCase().includes(lower) || n.summary.toLowerCase().includes(lower)) localResults.push({ type: 'news', slug: n.slug, title: n.title, locale: 'en' }) })
    NOTICES.forEach((n) => { if (n.title.toLowerCase().includes(lower) || n.summary.toLowerCase().includes(lower)) localResults.push({ type: 'notice', slug: n.slug, title: n.title, locale: 'en' }) })
    EVENTS.forEach((e) => { if (e.title.toLowerCase().includes(lower)) localResults.push({ type: 'event', slug: e.slug, title: e.title, locale: 'en' }) })
    textPages.forEach((p) => { if (p.title.toLowerCase().includes(lower)) localResults.push({ type: 'page', slug: p.path, title: p.title, locale: 'en' }) })
  }

  const rows = live ? remote?.rows || [] : localResults
  const count = rows.length

  return (
    <section className="wrap band">
      <h1 className="page-title">Search</h1>
      <p>{q ? `${count} result${count === 1 ? '' : 's'} for "${q}"` : 'Enter a word to search the site.'}</p>
      {q && rows.length === 0 && <p>No results found. Try a different word.</p>}
      {rows.map((row, i) => {
        const type = row.type || row.item_type
        const slug = row.slug
        const href = publicHref(locale, type, slug) || (type === 'page' ? `/${locale}/${slug}` : '')
        if (!href) return null
        return (
          <Link className="row-link search-result" key={i} to={href} data-anim="fade-up" data-delay={i * 0.03}>
            <strong>{row.title}</strong>
            <span className="meta">{type} · {languageLabel(row.locale)}</span>
          </Link>
        )
      })}
    </section>
  )
}

export function SitemapPage() {
  const { locale } = useParams()
  usePageMeta({ title: 'Sitemap', description: '', index: true })
  return (
    <section className="wrap band measure">
      <h1 className="page-title">Sitemap</h1>
      <hr className="gold-rule" aria-hidden="true" />
      <ul className="sitemap-list">
        <li><Link to={`/${locale}`}>Home</Link></li>
        <li className="sitemap-group">About
          <ul>
            <li><Link to={`/${locale}/about`}>School profile</Link></li>
            <li><Link to={`/${locale}/about/history`}>History</Link></li>
            <li><Link to={`/${locale}/about/vision`}>Vision and mission</Link></li>
            <li><Link to={`/${locale}/about/principal`}>Principal's message</Link></li>
            <li><Link to={`/${locale}/about/identity`}>School identity</Link></li>
          </ul>
        </li>
        <li className="sitemap-group">Academics
          <ul>
            <li><Link to={`/${locale}/academics`}>Overview</Link></li>
            <li><Link to={`/${locale}/academics/grades`}>Grades and subjects</Link></li>
            <li><Link to={`/${locale}/academics/mediums`}>Language mediums</Link></li>
            <li><Link to={`/${locale}/academics/examinations`}>Examination information</Link></li>
            <li><Link to={`/${locale}/academics/resources`}>Learning resources</Link></li>
          </ul>
        </li>
        <li className="sitemap-group">Student Life
          <ul>
            <li><Link to={`/${locale}/student-life`}>Overview</Link></li>
            <li><Link to={`/${locale}/student-life/sports`}>Sports</Link></li>
            <li><Link to={`/${locale}/student-life/clubs`}>Clubs and societies</Link></li>
            <li><Link to={`/${locale}/student-life/achievements`}>Achievements</Link></li>
            <li><Link to={`/${locale}/student-life/activities`}>Activities</Link></li>
          </ul>
        </li>
        <li><Link to={`/${locale}/news`}>News</Link></li>
        <li><Link to={`/${locale}/notices`}>Notices</Link></li>
        <li><Link to={`/${locale}/downloads`}>Downloads</Link></li>
        <li><Link to={`/${locale}/archive`}>Archive</Link></li>
        <li><Link to={`/${locale}/events`}>Events</Link></li>
        <li><Link to={`/${locale}/events/calendar`}>Calendar</Link></li>
        <li><Link to={`/${locale}/events/past`}>Past events</Link></li>
        <li><Link to={`/${locale}/gallery`}>Gallery</Link></li>
        <li className="sitemap-group">Community
          <ul>
            <li><Link to={`/${locale}/community`}>School community</Link></li>
            <li><Link to={`/${locale}/community/staff`}>Staff directory</Link></li>
            <li><Link to={`/${locale}/community/oga`}>Old Girls' Association</Link></li>
            <li><Link to={`/${locale}/community/development`}>School development</Link></li>
          </ul>
        </li>
        <li><Link to={`/${locale}/contact`}>Contact</Link></li>
        <li><Link to={`/${locale}/search`}>Search</Link></li>
        <li><Link to={`/${locale}/privacy`}>Privacy</Link></li>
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
      <h1 className="page-title" lang={locale}>{name}</h1>
      <p>This page is not yet available in {name}. You can read it in English, or return to the list.</p>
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
      <p>The page you are looking for does not exist.</p>
      <p><Link to="/en">← Home</Link></p>
    </div>
  )
}
