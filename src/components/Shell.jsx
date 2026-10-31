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

function href(locale, to) {
  return to ? `/${locale}/${to}` : `/${locale}`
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
  }

  return (
    <PageMetaContext.Provider value={setPageMeta}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="topbar">
        <div className="topbar-row">
          <p>Official school website</p>
          <ul className="languages" aria-label="Language">
            {languageNames.map((language) => (
              <li key={language.code}>
                <button
                  type="button"
                  lang={language.code === 'si' ? 'si' : language.code === 'ta' ? 'ta' : 'en'}
                  aria-current={language.code === locale ? 'true' : undefined}
                  onClick={() => switchLanguage(language.code)}
                >
                  {language.label}
                </button>
              </li>
            ))}
          </ul>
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
              <input id={searchField} name="q" type="search" />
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
      </div>
      <main id="content">
        <div className="load-rule" aria-hidden="true" />
        {children}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p>{REGISTERED_NAME}</p>
          <p>{PUBLIC_NAME}</p>
          <nav aria-label="Footer">
            <Link to={`/${locale}/privacy`}>Privacy</Link>
            <Link to={`/${locale}/sitemap`}>Sitemap</Link>
            <Link to="/admin">Staff</Link>
          </nav>
          <ul className="languages" aria-label="Language">
            {languageNames.map((language) => (
              <li key={language.code}>
                <button
                  type="button"
                  lang={language.code === 'si' ? 'si' : language.code === 'ta' ? 'ta' : 'en'}
                  aria-current={language.code === locale ? 'true' : undefined}
                  onClick={() => switchLanguage(language.code)}
                >
                  {language.label}
                </button>
              </li>
            ))}
          </ul>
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
