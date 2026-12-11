import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { PageMetaContext, applyMeta, metaForPath } from '../meta.js'
import { playMotion } from '../motion.js'
import { publishedPage } from '../content.js'
import { isLive } from '../env.js'
import { contactLines } from '../present.js'
import {
  PUBLIC_NAME,
  REGISTERED_NAME,
  isLocale,
  nav,
} from '../site.js'

function href(locale, to) {
  return to ? `/${locale}/${to}` : `/${locale}`
}

const QUICK_LINKS = [
  { label: 'Notices', to: 'notices' },
  { label: 'News', to: 'news' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Contact', to: 'contact' },
]

export function Shell({ children }) {
  const location = useLocation()
  const segment = location.pathname.split('/')[1]
  const locale = isLocale(segment) ? segment : 'en'
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [pageMeta, setPageMeta] = useState(null)
  const [contact, setContact] = useState(null)
  const [contactReady, setContactReady] = useState(!isLive())
  const panelRef = useRef(null)
  const searchField = useId()

  useEffect(() => {
    document.documentElement.lang = 'en'
    const base = metaForPath(location.pathname)
    applyMeta({
      title: pageMeta?.title || base.title,
      description: pageMeta?.description || base.description,
      path: pageMeta?.path || base.path,
      index: pageMeta ? pageMeta.index : base.index,
    })
  }, [location.pathname, pageMeta])

  useEffect(() => {
    let cancel = false
    let stop = () => {}
    playMotion(document.getElementById('content'))
      .then((revert) => {
        if (cancel) revert()
        else stop = revert
      })
      .catch(() => {
        document.documentElement.classList.remove('motion')
      })
    return () => {
      cancel = true
      stop()
    }
  }, [location.pathname])

  useLayoutEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    if (location.hash) return undefined
    const main = document.getElementById('content')
    const scrolling = document.scrollingElement || document.documentElement
    const jump = () => {
      if (document.activeElement instanceof HTMLElement && document.activeElement !== main) {
        document.activeElement.blur()
      }
      const previous = scrolling.style.scrollBehavior
      scrolling.style.scrollBehavior = 'auto'
      scrolling.scrollTop = 0
      window.scrollTo(0, 0)
      scrolling.style.scrollBehavior = previous
    }
    jump()
    main?.focus({ preventScroll: true })
    let frames = 0
    let frame = 0
    const pin = () => {
      const previous = scrolling.style.scrollBehavior
      scrolling.style.scrollBehavior = 'auto'
      scrolling.scrollTop = 0
      window.scrollTo(0, 0)
      scrolling.style.scrollBehavior = previous
      frames += 1
      if (frames < 8) frame = window.requestAnimationFrame(pin)
    }
    frame = window.requestAnimationFrame(pin)
    const stop = () => {
      frames = 8
    }
    window.addEventListener('wheel', stop, { passive: true, once: true })
    window.addEventListener('touchmove', stop, { passive: true, once: true })
    window.addEventListener('keydown', stop)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isLive()) {
      setContact(null)
      setContactReady(true)
      return undefined
    }
    let ignore = false
    publishedPage(locale, 'contact')
      .then((result) => {
        if (ignore) return
        setContact(contactLines(result.row?.body))
        setContactReady(true)
      })
      .catch(() => {
        if (ignore) return
        setContact(null)
        setContactReady(true)
      })
    return () => {
      ignore = true
    }
  }, [locale])

  useEffect(() => {
    if (!menuOpen) return undefined
    const header = panelRef.current?.closest('header')
    const focusable = [...(header?.querySelectorAll('a, button, input') || [])].filter(
      (el) => el.offsetParent !== null,
    )
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab' || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function onSearch(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const q = String(data.get('q') || '').trim()
    navigate(`/${locale}/search${q ? `?q=${encodeURIComponent(q)}` : ''}`)
  }

  return (
    <PageMetaContext.Provider value={setPageMeta}>
      <div className="site">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className={stuck ? 'nav stuck' : 'nav'}>
          <div className="nav-stack">
            <div className="top-strip">
              <div className="top-strip-inner">
                <nav className="top-strip-links" aria-label="Quick">
                  {QUICK_LINKS.map((item) => (
                    <NavLink key={item.to} to={href(locale, item.to)}>
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <button
                  className="strip-search"
                  type="button"
                  aria-expanded={searchOpen}
                  onClick={() => setSearchOpen((open) => !open)}
                >
                  Search
                </button>
              </div>
            </div>
            <div className="nav-inner">
              <Link className="brand" to={`/${locale}`}>
                <img className="brand-crest" src="/school/crest.jpg" alt="" />
                <span className="brand-text">
                  <span className="brand-name">{PUBLIC_NAME}</span>
                  <span className="brand-registered">{REGISTERED_NAME}</span>
                </span>
              </Link>
              <button
                className="menu-toggle"
                type="button"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? 'Close' : 'Menu'}
              </button>
              <nav className="desktop-nav" aria-label="Primary">
                {nav.map((item) =>
                  item.children ? (
                    <div className="menu-parent" key={item.label}>
                      <NavLink to={href(locale, item.to)}>{item.label}</NavLink>
                      <div
                        className={item.children.length > 6 ? 'subpanel wide' : 'subpanel'}
                        role="group"
                        aria-label={item.label}
                      >
                        {item.children.map((child) => (
                          <NavLink key={child.to} to={href(locale, child.to)}>
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <NavLink key={item.label} to={href(locale, item.to)} end={item.to === ''}>
                      {item.label}
                    </NavLink>
                  ),
                )}
              </nav>
            </div>
            <form
              className={searchOpen ? 'search-panel is-open' : 'search-panel'}
              role="search"
              onSubmit={onSearch}
              inert={searchOpen ? undefined : true}
              aria-hidden={searchOpen ? undefined : true}
            >
              <div className="search-panel-row">
                <label htmlFor={searchField}>
                  Search the site
                  <input id={searchField} name="q" type="search" />
                </label>
                <button className="button-primary" type="submit">
                  Search
                </button>
              </div>
            </form>
          </div>
          {menuOpen ? (
            <div className="mobile-panel" ref={panelRef} role="dialog" aria-label="Menu">
              <nav aria-label="Primary">
                {nav.map((item) => (
                  <div
                    className={item.children && item.children.length > 6 ? 'menu-group wide' : 'menu-group'}
                    key={item.label}
                  >
                    {item.children ? <p className="group-label">{item.label}</p> : null}
                    {(item.children || [item]).map((child) => (
                      <NavLink
                        key={child.to + child.label}
                        to={href(locale, child.to)}
                        end={child.to === ''}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                ))}
              </nav>
              <form role="search" onSubmit={onSearch}>
                <label htmlFor={`${searchField}-mobile`}>
                  Search the site
                  <input id={`${searchField}-mobile`} name="q" type="search" />
                </label>
                <button className="button-primary" type="submit">
                  Search
                </button>
              </form>
            </div>
          ) : null}
        </header>
        <main id="content" tabIndex={-1}>
          <div className="load-rule" aria-hidden="true" />
          {children}
        </main>
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-bar">
              <div className="footer-brand">
                <p className="footer-name">{PUBLIC_NAME}</p>
                {!contactReady ? (
                  <span className="ph-line footer-ph" aria-hidden="true" />
                ) : contact?.phone ? (
                  <p className="footer-contact">{contact.phone}</p>
                ) : contact?.address ? (
                  <p className="footer-contact">{contact.address}</p>
                ) : null}
              </div>
              <nav className="footer-links" aria-label="Footer">
                <Link to={`/${locale}/notices`}>Notices</Link>
                <Link to={`/${locale}/news`}>News</Link>
                <Link to={`/${locale}/gallery`}>Gallery</Link>
                <Link to={`/${locale}/contact`}>Contact</Link>
                <Link to="/admin">Staff</Link>
              </nav>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} {PUBLIC_NAME}</p>
            </div>
          </div>
        </footer>
      </div>
    </PageMetaContext.Provider>
  )
}

export function SectionHeading({ eyebrow, title }) {
  return (
    <header>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      <hr className="gold-rule" aria-hidden="true" />
    </header>
  )
}
