import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides, bannerFor } from '../photos.js'
import { PUBLIC_NAME } from '../site.js'

export function SchoolMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <path d="M20 36c3.2-10 8.4-15 12-15s8.8 5 12 15" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M38 20.5a8 8 0 1 0 0 12 6.2 6.2 0 1 1 0-12z" fill="currentColor" />
      <path d="M22 44h20M24 48h16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export function HeroArt() {
  const raw = useId().replace(/:/g, '')
  const sky = `${raw}-sky`
  const ground = `${raw}-ground`
  const arch = `${raw}-arch`
  return (
    <svg className="hero-art" viewBox="0 0 720 460" role="img" aria-label="Sample picture of a school courtyard">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1020" />
          <stop offset="0.55" stopColor="#6d2442" />
          <stop offset="1" stopColor="#c47b58" />
        </linearGradient>
        <linearGradient id={ground} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d4a38" />
          <stop offset="1" stopColor="#0e2c22" />
        </linearGradient>
        <linearGradient id={arch} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6efe2" />
          <stop offset="1" stopColor="#e4d3b0" />
        </linearGradient>
      </defs>
      <rect width="720" height="460" fill={`url(#${sky})`} />
      <circle cx="560" cy="92" r="36" fill="#f3e2b8" />
      <circle cx="548" cy="84" r="30" fill="#6d2442" />
      <g fill="none" stroke="#e7d3a4" strokeWidth="1.2" opacity="0.7">
        <path d="M40 40h24M52 28v24M660 70h18M669 61v18" />
      </g>
      <rect y="300" width="720" height="160" fill={`url(#${ground})`} />
      <path d="M0 318c80-28 140-8 220-20s150-36 230-18 160 8 270-16v196H0Z" fill="#14382c" opacity="0.85" />
      <g fill={`url(#${arch})`}>
        <path d="M78 300V168h64c40 0 64 28 64 66v66H78z" />
        <path d="M250 300V150h84c48 0 78 34 78 78v72H250z" />
        <path d="M470 300V176h70c36 0 58 26 58 60v64H470z" />
      </g>
      <g fill="#4a1830">
        <path d="M96 300V186h46c28 0 46 20 46 48v66H96z" />
        <path d="M270 300V170h62c34 0 56 24 56 56v74H270z" />
        <path d="M488 300V194h52c26 0 42 18 42 44v62H488z" />
      </g>
      <g fill="#e7d3a4">
        <rect x="168" y="214" width="22" height="34" rx="11" />
        <rect x="352" y="196" width="26" height="40" rx="13" />
        <rect x="548" y="220" width="20" height="32" rx="10" />
      </g>
      <path d="M120 300h28v-36h-28zM300 300h34v-48h-34zM520 300h26v-32h-26z" fill="#2a121c" />
      <path d="M40 300h640" stroke="#e7d3a4" strokeWidth="1.5" opacity="0.5" />
    </svg>
  )
}

function SocialIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    className: 'social-icon',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
  }
  if (name === 'Facebook') {
    return (
      <svg {...common}>
        <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'Instagram') {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'YouTube') {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="M11 9.5v5l4-2.5-4-2.5z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M6 18c6-1 10-5 11-11" />
      <path d="M8 8c2 4 4 6 8 8" />
      <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const SOCIAL = ['Facebook', 'Instagram', 'YouTube', 'WhatsApp']

export function SocialLinks() {
  return (
    <ul className="social">
      {SOCIAL.map((label) => (
        <li key={label}>
          <button type="button" className="social-button" aria-label={`${label}, not linked yet`}>
            <SocialIcon name={label} />
            <span>{label}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export function PageIntro({ eyebrow, title, sample, lang }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        {eyebrow ? <p className="page-kicker">{eyebrow}</p> : null}
        <h1 className="page-title" lang={lang}>
          {title}
        </h1>
        {sample ? <p className="page-note">Sample text. Replace this before the public launch.</p> : null}
      </div>
    </header>
  )
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduce(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduce
}

export function HeroSlider({ locale }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = heroSlides[index] || heroSlides[0]

  useEffect(() => {
    if (reduce || paused) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused, reduce])

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Welcome"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      {heroSlides.map((item, itemIndex) => (
        <div
          className={itemIndex === index ? 'hero-slide is-active' : 'hero-slide'}
          key={item.url}
          aria-hidden={itemIndex !== index}
        >
          <img src={item.url} alt="" />
        </div>
      ))}
      <div className="hero-overlay" />
      <div className="hero-content wrap">
        <p className="eyebrow hero-eyebrow">Welcome to</p>
        <h1 className="display hero-title">{PUBLIC_NAME}</h1>
        <p className="hero-caption">{slide.caption}</p>
        <div className="hero-actions">
          <Link className="button-primary hero-btn" to={`/${locale}/notices`}>
            Read Notices
          </Link>
          <Link className="button-outline hero-btn" to={`/${locale}/about`}>
            About Our School
          </Link>
        </div>
      </div>
      <div className="hero-dots">
        {heroSlides.map((item, itemIndex) => (
          <button
            key={item.url}
            type="button"
            aria-label={item.caption}
            aria-current={itemIndex === index ? 'true' : undefined}
            onClick={() => setIndex(itemIndex)}
          />
        ))}
      </div>
    </section>
  )
}

export function PageBanner({ section = 'about', eyebrow, title, lang }) {
  const banner = bannerFor(section)
  return (
    <header className="page-banner">
      <img src={banner.url} alt="" />
      <div className="page-banner-shade" />
      <div className="wrap page-banner-text">
        {eyebrow ? <p className="page-kicker">{eyebrow}</p> : null}
        <h1 className="page-title" lang={lang}>
          {title}
        </h1>
      </div>
    </header>
  )
}

export function LinePlaceholder({ lines = 4 }) {
  return (
    <div className="ph-block" aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => (
        <span className={index === lines - 1 ? 'ph-line ph-line-short' : 'ph-line'} key={index} />
      ))}
    </div>
  )
}

export function CardPlaceholder({ count = 3 }) {
  return (
    <div className="ph-cards" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div className="ph-card" key={index}>
          <span className="ph-media" />
          <span className="ph-line" />
          <span className="ph-line ph-line-short" />
        </div>
      ))}
    </div>
  )
}

export function ListPlaceholder({ kind = 'cards' }) {
  if (kind === 'rows') return <LinePlaceholder lines={6} />
  return <CardPlaceholder count={kind === 'gallery' ? 3 : 3} />
}
