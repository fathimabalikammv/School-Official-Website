import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Shell } from './components/Shell.jsx'
import { HomePage } from './pages/HomePage.jsx'
import {
  CollectionPage,
  ContactPage,
  ItemPage,
  NotFoundPage,
  SearchPage,
  SitemapPage,
  TextPage,
} from './pages/Pages.jsx'
import { isLocale } from './site.js'

const AdminRoot = lazy(() => import('./admin/Root.jsx'))

function LocaleRedirect() {
  const location = useLocation()
  const path = location.pathname === '/' ? '' : location.pathname
  return <Navigate to={`/en${path}${location.search}`} replace />
}

function LocaleGate() {
  const location = useLocation()
  const locale = location.pathname.split('/')[1]
  if (locale === 'si' || locale === 'ta') {
    const rest = location.pathname.replace(/^\/(si|ta)/, '')
    return <Navigate to={`/en${rest}${location.search}`} replace />
  }
  if (!isLocale(locale)) {
    return <Navigate to={`/en${location.pathname}${location.search}`} replace />
  }
  return (
    <Shell>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="about" element={<TextPage />} />
        <Route path="about/:leaf" element={<TextPage />} />
        <Route path="academics" element={<TextPage />} />
        <Route path="academics/:leaf" element={<TextPage />} />
        <Route path="student-life" element={<TextPage />} />
        <Route path="student-life/:leaf" element={<TextPage />} />
        <Route path="community" element={<TextPage />} />
        <Route path="community/:leaf" element={<TextPage />} />
        <Route path="privacy" element={<TextPage />} />
        <Route path="news" element={<CollectionPage kind="news" />} />
        <Route path="news/:slug" element={<ItemPage type="news" label="news item" />} />
        <Route path="notices" element={<CollectionPage kind="notices" />} />
        <Route path="notices/:slug" element={<ItemPage type="notice" label="notice" />} />
        <Route path="downloads" element={<CollectionPage kind="downloads" />} />
        <Route path="downloads/:slug" element={<ItemPage type="download" label="download" />} />
        <Route path="archive" element={<CollectionPage kind="archive" />} />
        <Route path="events" element={<CollectionPage kind="events" />} />
        <Route path="events/calendar" element={<CollectionPage kind="calendar" />} />
        <Route path="events/past" element={<CollectionPage kind="past" />} />
        <Route path="events/:slug" element={<ItemPage type="event" label="event" />} />
        <Route path="gallery" element={<CollectionPage kind="gallery" />} />
        <Route path="gallery/:slug" element={<ItemPage type="gallery" label="album" />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="sitemap" element={<SitemapPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Shell>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LocaleRedirect />} />
      <Route
        path="/admin/*"
        element={
          <Suspense
            fallback={
              <main id="content" className="admin-main">
                <h1>Staff</h1>
                <p>Checking the staff session.</p>
              </main>
            }
          >
            <AdminRoot />
          </Suspense>
        }
      />
      <Route path="/:locale/*" element={<LocaleGate />} />
    </Routes>
  )
}
