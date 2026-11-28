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

export function standIn() {
  return null
}

export function pagePhotos(slug) {
  return schoolPhotos[slug] || []
}
