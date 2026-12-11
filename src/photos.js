const schoolPhotos = {
  landing: [
    {
      url: '/school/landing.jpg',
      alt: 'The school gate and name board at Muruthagahamula',
    },
  ],
  about: [
    {
      url: '/school/crest.jpg',
      alt: 'School crest of CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya',
    },
  ],
  identity: [
    {
      url: '/school/crest.jpg',
      alt: 'School crest of CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya',
    },
    { url: '/school/flag.jpg', alt: 'School flag' },
  ],
  principal: [
    {
      url: '/school/principal.jpg',
      alt: 'Portrait published on the school principal page',
    },
  ],
}

export const heroSlides = [
  {
    url: '/school/gate.jpg',
    alt: 'The school gate and name board at Muruthagahamula',
    caption: 'The school gate at Muruthagahamula',
  },
  {
    url: '/school/landing.jpg',
    alt: 'The maroon name board at the school gate, since 1941',
    caption: 'The name board at the school gate',
  },
  {
    url: '/school/hero.jpg',
    alt: 'The school building at Muruthagahamula',
    caption: 'The school building',
  },
]

const gate = {
  url: '/school/gate.jpg',
  alt: 'The school gate and name board at Muruthagahamula',
}
const landing = {
  url: '/school/landing.jpg',
  alt: 'The maroon name board at the school gate, since 1941',
}
const building = {
  url: '/school/hero.jpg',
  alt: 'The school building at Muruthagahamula',
}
const flag = { url: '/school/flag.jpg', alt: 'School flag' }
const crest = {
  url: '/school/crest.jpg',
  alt: 'School crest of CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya',
}

export const sectionBanners = {
  about: gate,
  academics: building,
  'student-life': flag,
  community: crest,
  news: landing,
  notices: landing,
  downloads: gate,
  archive: gate,
  events: building,
  gallery: landing,
  contact: gate,
  search: building,
  privacy: crest,
  sitemap: crest,
}

export function bannerFor(section) {
  return sectionBanners[section] || sectionBanners.about
}

export function standIn() {
  return null
}

export function pagePhotos(slug) {
  return schoolPhotos[slug] || []
}
