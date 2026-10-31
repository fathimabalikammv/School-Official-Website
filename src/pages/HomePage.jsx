import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SectionHeading } from '../components/Shell.jsx'
import { homeContent } from '../content.js'
import { isLive } from '../env.js'
import { PENDING, PUBLIC_NAME } from '../site.js'
import { MissingLanguage } from './Pages.jsx'

export function HomePage() {
  const { locale } = useParams()
  if (!isLive()) return <SampleHome locale={locale || 'en'} />
  return <LiveHome locale={locale || 'en'} />
}

function SampleHome({ locale }) {
  return (
    <>
      <div className="wrap hero">
        <div className="photo-frame" aria-hidden="true">
          Sample photograph frame
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Welcome</p>
          <h1 className="display">{PUBLIC_NAME}</h1>
          <p className="lead">
            <strong>Sample.</strong> Welcome. School notices and information for students, parents, and
            the public.
          </p>
          <Link className="quiet" to={`/${locale}/notices`}>
            Notices
          </Link>
          <p className="sample-note">The welcome line is a sample and can be replaced.</p>
        </div>
      </div>

      <section className="band">
        <div className="wrap measure">
          <SectionHeading eyebrow="The school" title="Introduction" />
          <p className="pending">{PENDING}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Today" title="News and notices" />
          <p className="empty-block">
            <strong>There is no current notice.</strong>
            <span className="meta">
              <Link to={`/${locale}/archive`}>Archive</Link>
              {' · '}
              <Link to={`/${locale}/contact`}>Contact</Link>
            </span>
          </p>
          <p className="empty-block">
            <strong>There are no news items yet.</strong>
            <span className="meta">
              <Link to={`/${locale}/news`}>News</Link>
            </span>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Dates" title="Upcoming events" />
          <p className="empty-block">
            <strong>There are no upcoming events listed.</strong>
            <span className="meta">
              <Link to={`/${locale}/events/calendar`}>School calendar</Link>
            </span>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <SectionHeading eyebrow="Learning" title="Academics" />
            <p className="pending">{PENDING}</p>
            <Link className="quiet" to={`/${locale}/academics`}>
              Academics
            </Link>
          </div>
          <div>
            <SectionHeading eyebrow="School life" title="Student life" />
            <p className="pending">{PENDING}</p>
            <Link className="quiet" to={`/${locale}/student-life`}>
              Student life
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap measure">
          <SectionHeading eyebrow="Community" title="Old Girls' Association" />
          <p className="pending">{PENDING}</p>
          <Link className="quiet" to={`/${locale}/community`}>
            School community
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap measure">
          <SectionHeading eyebrow="Visit" title="Contact" />
          <p className="pending">{PENDING}</p>
          <Link className="quiet" to={`/${locale}/contact`}>
            Contact the school
          </Link>
        </div>
      </section>
    </>
  )
}

function LiveHome({ locale }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    let ignore = false
    homeContent(locale)
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch(() => {
        if (!ignore) setData({ live: true, notices: [], news: [], events: [], about: null, community: null, error: true })
      })
    return () => {
      ignore = true
    }
  }, [locale])

  if (!data) {
    return (
      <div className="wrap band">
        <h1 className="display">{PUBLIC_NAME}</h1>
        <p>Loading.</p>
      </div>
    )
  }

  const empty = !data.about && !data.community && !data.notices.length && !data.news.length && !data.events.length
  if (locale !== 'en' && empty) return <MissingLanguage />

  return (
    <>
      <div className="wrap hero">
        <div className="hero-copy">
          <h1 className="display">{PUBLIC_NAME}</h1>
          <Link className="quiet" to={`/${locale}/notices`}>
            Notices
          </Link>
        </div>
      </div>
      {data.about?.summary || data.about?.body ? (
        <section className="band">
          <div className="wrap measure" lang={locale}>
            <SectionHeading eyebrow="The school" title={data.about.title || 'Introduction'} />
            <p className="prose">{data.about.summary || data.about.body}</p>
          </div>
        </section>
      ) : null}
      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Today" title="News and notices" />
          {data.notices.length ? (
            data.notices.map((row) => (
              <Link className="row-link" key={row.id} to={`/${locale}/notices/${row.slug}`}>
                <strong>{row.title}</strong>
                {row.summary ? <span className="meta">{row.summary}</span> : null}
              </Link>
            ))
          ) : (
            <p className="empty-block">
              <strong>There is no current notice.</strong>
            </p>
          )}
          {data.news.length ? (
            data.news.map((row) => (
              <Link className="row-link" key={row.id} to={`/${locale}/news/${row.slug}`}>
                <strong>{row.title}</strong>
              </Link>
            ))
          ) : (
            <p className="empty-block">
              <strong>There are no news items yet.</strong>
            </p>
          )}
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <SectionHeading eyebrow="Dates" title="Upcoming events" />
          {data.events.length ? (
            data.events.map((row) => (
              <Link className="row-link" key={row.id} to={`/${locale}/events/${row.slug}`}>
                <strong>{row.title}</strong>
              </Link>
            ))
          ) : (
            <p className="empty-block">
              <strong>There are no upcoming events listed.</strong>
            </p>
          )}
        </div>
      </section>
      {data.community?.summary ? (
        <section className="band">
          <div className="wrap measure" lang={locale}>
            <SectionHeading eyebrow="Community" title={data.community.title} />
            <p>{data.community.summary}</p>
          </div>
        </section>
      ) : null}
    </>
  )
}
