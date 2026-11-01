import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { PageMetaContext, applyMeta, metaForPath } from '../meta.js'
import { playMotion } from '../motion.js'
import {
  PUBLIC_NAME,
  REGISTERED_NAME,
  isLocale,
  languageNames,
  nav,
  storeLocale,
} from '../site.js'
import { NOTICES, SCHOOL_INFO } from '../fakeData.js'

function href(locale, to) {
  return to ? `/${locale}/${to}` : `/${locale}`
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(date)
}

export function Shell({ children }) {
  const location = useLocation()
  const segment = location.pathname.split('/')[1]
  const locale = isLocale(segment) ? segment : 'en'
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState('')
  const [stuck, setStuck] = useState(false)
  const [pageMeta, setPageMeta] = useState(null)
  const panelRef = useRef(null)
  const searchRef = useRef(null)
  const searchField = useId()

  const currentNotice = NOTICES.find((n) => new Date(n.expiry) > new Date())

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

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
    setOpenMenu('')
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!menuOpen) return undefined
    const panel = panelRef.current
    const focusable = panel?.querySelectorAll('a, button')
    focusable?.[0]?.focus()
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

  function switchLanguage(code) {
    storeLocale(code)
    const parts = location.pathname.split('/')
    parts[1] = code
    navigate(`${parts.join('/')}${location.search}`)
  }

  function onSearch(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const q = String(data.get('q') || '').trim()
    navigate(`/${locale}/search${q ? `?q=${encodeURIComponent(q)}` : ''}`)
    setSearchOpen(false)
  }

  return (
    <PageMetaContext.Provider value={setPageMeta}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="topbar">
        <div className="topbar-row">
          <p>Official school website</p>
          <div className="lang-switcher" aria-label="Language">
            {languageNames.map((language) => (
              <button
                key={language.code}
                type="button"
                lang={language.code === 'si' ? 'si' : language.code === 'ta' ? 'ta' : 'en'}
                aria-current={language.code === locale ? 'true' : undefined}
                onClick={() => switchLanguage(language.code)}
              >
                {language.label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className={stuck ? 'nav stuck' : 'nav'}>
        <div className="nav-inner">
          <Link className="brand" to={`/${locale}`}>
            {PUBLIC_NAME}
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
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    onClick={() =>
                      setOpenMenu((current) => (current === item.label ? '' : item.label))
                    }
                  >
                    {item.label}
                  </button>
                  {openMenu === item.label ? (
                    <div className="subpanel" role="group" aria-label={item.label}>
                      {item.children.map((child) => (
                        <NavLink key={child.to} to={href(locale, child.to)}>
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <NavLink key={item.label} to={href(locale, item.to)} end={item.to === ''}>
                  {item.label}
                </NavLink>
              ),
            )}
            <button
              className="search-toggle"
              type="button"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              Search
            </button>
          </nav>
        </div>
        {searchOpen ? (
          <form className="search-panel is-open" role="search" onSubmit={onSearch}>
            <label htmlFor={searchField}>
              Search the site
              <input id={searchField} name="q" type="search" placeholder="Search notices, news, events..." />
            </label>
            <button className="button-primary" type="submit">
              Search
            </button>
          </form>
        ) : null}
        {menuOpen ? (
          <div className="mobile-panel" ref={panelRef} role="dialog" aria-label="Menu">
            <nav aria-label="Primary">
              <NavLink to={href(locale, '')} end>
                Home
              </NavLink>
              <p className="group-label">News & Notices</p>
              {nav
                .find((item) => item.label === 'News & Notices')
                .children.map((child) => (
                  <NavLink key={child.to} to={href(locale, child.to)}>
                    {child.label}
                  </NavLink>
                ))}
              {nav
                .filter((item) => item.label !== 'Home' && item.label !== 'News & Notices')
                .map((item) => (
                  <div key={item.label}>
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
            <form role="search" onSubmit={onSearch} style={{ marginTop: '24px' }}>
              <label htmlFor={`${searchField}-mobile`}>
                Search the site
                <input id={`${searchField}-mobile`} name="q" type="search" placeholder="Search..." />
              </label>
              <button className="button-primary" type="submit">
                Search
              </button>
            </form>
          </div>
        ) : null}
      </div>
      <main id="content">
        <div className="load-rule" aria-hidden="true" />
        {children}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <p className="footer-name">{REGISTERED_NAME}</p>
              <p>{PUBLIC_NAME}</p>
              <p className="footer-contact">{SCHOOL_INFO.address}</p>
              <p className="footer-contact">{SCHOOL_INFO.phone} · {SCHOOL_INFO.email}</p>
              <nav className="footer-links" aria-label="Footer">
                <Link to={`/${locale}/privacy`}>Privacy</Link>
                <Link to={`/${locale}/sitemap`}>Sitemap</Link>
                <Link to="/admin">Staff</Link>
              </nav>
            </div>
            <div className="footer-social">
              <p className="footer-social-label">Follow Us</p>
              <div className="social-icons">
                <a className="social-icon" href="#" aria-label="Facebook" title="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a className="social-icon" href="#" aria-label="Instagram" title="Instagram">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a className="social-icon" href="#" aria-label="YouTube" title="YouTube">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a className="social-icon" href="#" aria-label="X" title="X (Twitter)">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} {PUBLIC_NAME}. All rights reserved.</p>
            <div className="lang-switcher" aria-label="Language">
              {languageNames.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  lang={language.code === 'si' ? 'si' : language.code === 'ta' ? 'ta' : 'en'}
                  aria-current={language.code === locale ? 'true' : undefined}
                  onClick={() => switchLanguage(language.code)}
                >
                  {language.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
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
