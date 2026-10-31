export const LOCALES = ['en', 'si', 'ta']
export const LOCALE_KEY = 'fb-locale'

export const PUBLIC_NAME = 'Fathima Balika Muslim Maha Vidyalaya'
export const REGISTERED_NAME = 'CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya'
export const PENDING = '[Pending official confirmation]'

export const languageNames = [
  { code: 'en', label: 'English' },
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
]

export function isLocale(value) {
  return LOCALES.includes(value)
}

export function readLocale() {
  try {
    const saved = localStorage.getItem(LOCALE_KEY)
    return isLocale(saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function storeLocale(code) {
  try {
    localStorage.setItem(LOCALE_KEY, code)
  } catch {
    /* private browsing can block storage */
  }
}

export const nav = [
  { label: 'Home', to: '' },
  {
    label: 'About',
    to: 'about',
    children: [
      { label: 'School profile', to: 'about' },
      { label: 'History', to: 'about/history' },
      { label: 'Vision and mission', to: 'about/vision' },
      { label: "Principal's message", to: 'about/principal' },
    ],
  },
  {
    label: 'Academics',
    to: 'academics',
    children: [
      { label: 'Overview', to: 'academics' },
      { label: 'Grades and subjects', to: 'academics/grades' },
      { label: 'Language mediums', to: 'academics/mediums' },
      { label: 'Examination information', to: 'academics/examinations' },
    ],
  },
  {
    label: 'Student Life',
    to: 'student-life',
    children: [
      { label: 'Overview', to: 'student-life' },
      { label: 'Sports', to: 'student-life/sports' },
      { label: 'Clubs and societies', to: 'student-life/clubs' },
      { label: 'Achievements', to: 'student-life/achievements' },
    ],
  },
  {
    label: 'News & Notices',
    to: 'notices',
    children: [
      { label: 'News', to: 'news' },
      { label: 'Notices', to: 'notices' },
      { label: 'Downloads', to: 'downloads' },
      { label: 'Archive', to: 'archive' },
    ],
  },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Contact', to: 'contact' },
]

export const textPages = [
  { path: 'about', title: 'School profile', group: 'About' },
  { path: 'about/history', title: 'History', group: 'About' },
  { path: 'about/vision', title: 'Vision and mission', group: 'About' },
  { path: 'about/principal', title: "Principal's message", group: 'About' },
  { path: 'about/identity', title: 'School identity', group: 'About' },
  { path: 'academics', title: 'Academics', group: 'Academics' },
  { path: 'academics/grades', title: 'Grades and subjects', group: 'Academics' },
  { path: 'academics/mediums', title: 'Language mediums', group: 'Academics' },
  { path: 'academics/examinations', title: 'Examination information', group: 'Academics' },
  { path: 'academics/resources', title: 'Learning resources', group: 'Academics' },
  { path: 'student-life', title: 'Student life', group: 'Student Life' },
  { path: 'student-life/sports', title: 'Sports', group: 'Student Life' },
  { path: 'student-life/clubs', title: 'Clubs and societies', group: 'Student Life' },
  { path: 'student-life/achievements', title: 'Achievements', group: 'Student Life' },
  { path: 'student-life/activities', title: 'Activities', group: 'Student Life' },
  { path: 'community', title: 'School community', group: 'Community' },
  { path: 'community/staff', title: 'Staff', group: 'Community' },
  { path: 'community/oga', title: "Old Girls' Association", group: 'Community' },
  { path: 'community/development', title: 'School development', group: 'Community' },
  { path: 'privacy', title: 'Privacy', group: 'Utility' },
]

export const collections = {
  news: { title: 'News', empty: 'There are no news items yet.' },
  notices: { title: 'Official notices', empty: 'There is no current notice.' },
  downloads: { title: 'Downloads', empty: 'There are no downloads yet.' },
  archive: { title: 'Archive', empty: 'The archive is empty.' },
  events: { title: 'Upcoming events', empty: 'There are no upcoming events listed.' },
  calendar: { title: 'School calendar', empty: 'There are no dates listed yet.' },
  past: { title: 'Past events', empty: 'There are no past events listed.' },
  gallery: { title: 'Gallery', empty: 'There are no albums yet.' },
}

export function pageByPath(path) {
  return textPages.find((page) => page.path === path)
}
