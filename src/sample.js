const NOTE = 'Sample text. Replace this before the public launch.'

export const sampleMotto = 'Learn with dignity.'

export const sampleWelcome =
  'Fathima Balika Muslim Maha Vidyalaya welcomes students, parents, and the public. This introduction is a sample so the homepage has a finished shape. The school will replace it with its own words.'

export const sampleVision = 'A school where every girl can learn with dignity, care, and a calm sense of purpose.'

export const sampleMission =
  'To teach with patience, to keep a respectful school, and to help each student do careful work.'

export const samplePrincipal = {
  name: 'Sample Principal',
  summary: 'A short greeting from the principal’s desk, written so the page can be seen before the real message arrives.',
  body: `${NOTE}\n\nIt is a pleasure to greet students, parents, and well-wishers. This message is a sample. The principal’s name and the real message will be placed here when the school sends them.\n\nUntil then, this page shows how the greeting will sit with the rest of the site.`,
}

export const sampleFacts = [
  { id: 'sample-grades', value: '13', label: 'Sample grades' },
  { id: 'sample-mediums', value: '3', label: 'Sample mediums' },
  { id: 'sample-houses', value: '4', label: 'Sample houses' },
]

export const sampleAchievements = [
  { title: 'A sample zonal result', text: 'No real place or year is claimed here. This card shows how an achievement will look.' },
  { title: 'A sample prize-giving line', text: 'The school will replace this with a result it is willing to publish.' },
  { title: 'A sample club mention', text: 'Clubs, sports, and exhibitions can each have a short public line.' },
]

export const sampleNotices = [
  {
    id: 'sample-notice-term',
    slug: 'sample-term-opening',
    title: 'Term opening arrangements',
    summary: 'Sample. A notice about the first week of term.',
    body: `${NOTE}\n\nStudents are asked to read the term dates on the notice board at school. This sample does not set a real date.`,
    noticeNumber: 'SAMPLE-1',
  },
  {
    id: 'sample-notice-uniform',
    slug: 'sample-uniform-reminder',
    title: 'Uniform reminder',
    summary: 'Sample. A short reminder a parent might read.',
    body: `${NOTE}\n\nThe uniform rules will be written here when the school confirms them. This sample does not describe a real uniform.`,
    noticeNumber: 'SAMPLE-2',
  },
]

export const sampleNews = [
  {
    id: 'sample-news-prize',
    slug: 'sample-prize-giving',
    title: 'Annual prize-giving',
    summary: 'Sample. How a news story introduces a school day.',
    body: `${NOTE}\n\nThe prize-giving is the kind of day the news page can carry: a title, a date, and a short account. No real prize list is included.`,
  },
  {
    id: 'sample-news-science',
    slug: 'sample-science-day',
    title: 'Science day',
    summary: 'Sample. A second story so the news list is not a single line.',
    body: `${NOTE}\n\nStudents might show projects, and the page can hold a photograph later. This story has no photograph yet.`,
  },
  {
    id: 'sample-news-library',
    slug: 'sample-reading-week',
    title: 'Library reading week',
    summary: 'Sample. A quieter story beside the larger events.',
    body: `${NOTE}\n\nA reading week is a useful example of ordinary school news. The dates are not real.`,
  },
]

export const sampleEvents = [
  {
    id: 'sample-event-prize',
    slug: 'sample-prize-giving-day',
    title: 'Prize-giving',
    summary: 'Sample. An upcoming day on the school calendar.',
    body: `${NOTE}\n\nFamilies would see the time and the place here. This date is only for the layout.`,
    venue: 'School hall',
    when: '20 November 2026, 9:00 am',
  },
  {
    id: 'sample-event-sports',
    slug: 'sample-sports-meet',
    title: 'Sports meet',
    summary: 'Sample. A second date so the list can show more than one event.',
    body: `${NOTE}\n\nTrack and field events would be listed when the school publishes them.`,
    venue: 'School grounds',
    when: '12 December 2026, 8:00 am',
  },
]

export const samplePast = [
  {
    id: 'sample-event-houses',
    slug: 'sample-inter-house',
    title: 'Inter-house meet',
    summary: 'Sample. A past date for the archive of events.',
    body: `${NOTE}\n\nThis meet is not a real result. It shows how a finished event remains on the site.`,
    venue: 'School grounds',
    when: '15 March 2026',
  },
]

export const sampleAlbums = [
  {
    id: 'sample-album-day',
    slug: 'sample-school-day',
    title: 'School day',
    summary: 'Sample. An album cover before photographs are approved.',
    body: `${NOTE}\n\nPhotographs of students stay off this album until the school allows them. The picture on the homepage is a drawn stand-in, not a photograph of the building.`,
  },
  {
    id: 'sample-album-class',
    slug: 'sample-classrooms',
    title: 'Classrooms',
    summary: 'Sample. A second album so the gallery is not one tile.',
    body: `${NOTE}\n\nClassroom pictures can be added by staff when a photograph and its credit are ready.`,
  },
]

export const sampleDownloads = [
  {
    id: 'sample-download-form',
    slug: 'sample-application',
    title: 'Sample application form',
    summary: 'Sample. A download row with no file attached.',
    body: `${NOTE}\n\nA parent would open a PDF from this row. No file is attached to the sample, so there is nothing to download.`,
  },
]

export const samplePages = {
  about: {
    title: 'School profile',
    summary: sampleWelcome,
    body: `${NOTE}\n\nFathima Balika Muslim Maha Vidyalaya is a girls’ school in Udunuwara. This profile is a sample. It does not state a founding year, a student count, or an award.\n\nParents can read notices, news, and downloads on this site. English, Sinhala, and Tamil are published separately.`,
  },
  history: {
    title: 'History',
    summary: 'Sample. The place where the school’s own dates will be written.',
    body: `${NOTE}\n\nThe history page is for the year the school opened, the first principal, and how the buildings grew. None of those facts are filled in here.`,
  },
  vision: {
    title: 'Vision and mission',
    summary: sampleVision,
    body: `${NOTE}\n\nMission. ${sampleMission}`,
  },
  principal: {
    title: "Principal's message",
    summary: samplePrincipal.summary,
    body: samplePrincipal.body,
  },
  identity: {
    title: 'School identity',
    summary: sampleMotto,
    body: `${NOTE}\n\nThe line above is a sample motto, not a motto the school has approved. Uniform, houses, and symbols can be described on this page when the school confirms them.`,
  },
  academics: {
    title: 'Academics',
    summary: 'Sample. Grades, mediums, and examinations will be set out from this page.',
    body: `${NOTE}\n\nThe academics pages can list the grades the school teaches, the language mediums, and what parents need to know about public examinations. No student’s marks belong here.`,
  },
  grades: {
    title: 'Grades and subjects',
    summary: 'Sample. A list of grades and subjects can grow from this page.',
    body: `${NOTE}\n\nA Maha Vidyalaya may teach from the primary grades through the advanced level. This sample does not name the streams the school actually offers.`,
  },
  mediums: {
    title: 'Language mediums',
    summary: 'Sample. The mediums of instruction will be named here.',
    body: `${NOTE}\n\nSinhala, Tamil, and English are the three languages of this website. That is not a statement of which mediums the classrooms use.`,
  },
  examinations: {
    title: 'Examination information',
    summary: 'Sample. Public examination notes for parents.',
    body: `${NOTE}\n\nThis page can hold dates, instructions, and links the school wants parents to see. It does not hold private results.`,
  },
  resources: {
    title: 'Learning resources',
    summary: 'Sample. Useful links can be added when the school chooses them.',
    body: `${NOTE}\n\nTextbooks, syllabuses, and other public links can be listed here. No link is included in the sample.`,
  },
  'student-life': {
    title: 'Student life',
    summary: 'Sample. Sports, clubs, and activities begin from this page.',
    body: `${NOTE}\n\nStudent life is the public face of games, societies, and school days. Photographs of students wait for the school’s permission.`,
  },
  sports: {
    title: 'Sports',
    summary: 'Sample. Games the school may later choose to name.',
    body: `${NOTE}\n\nAthletics, netball, and other games can be named here. This sample does not claim that any team holds a title.`,
  },
  clubs: {
    title: 'Clubs and societies',
    summary: 'Sample. A list of clubs can be published one name at a time.',
    body: `${NOTE}\n\nA society page works best as a simple list: the name, a sentence, and a teacher’s public role if the school agrees. No club is confirmed in this sample.`,
  },
  achievements: {
    title: 'Achievements',
    summary: 'Sample. Public results the school is willing to show.',
    body: `${NOTE}\n\n${sampleAchievements.map((item) => `${item.title}. ${item.text}`).join('\n\n')}`,
  },
  activities: {
    title: 'Activities',
    summary: 'Sample. Exhibitions, camps, and ordinary school days.',
    body: `${NOTE}\n\nGuiding, cadetting, exhibitions, and religious programmes can be described when the school writes them. Nothing in this paragraph is a real programme.`,
  },
  community: {
    title: 'School community',
    summary: 'Sample. Parents, past pupils, and friends of the school.',
    body: `${NOTE}\n\nThe community pages can introduce the staff directory, the Old Girls’ Association, and school development. Each of those still needs the school’s own text.`,
  },
  staff: {
    title: 'Staff',
    summary: 'Sample. A directory starts only with names the person has agreed to publish.',
    body: `${NOTE}\n\nNo teacher is named in this sample. Home addresses and private telephone numbers do not belong on this page.`,
  },
  oga: {
    title: "Old Girls' Association",
    summary: 'Sample. A short welcome for past pupils.',
    body: `${NOTE}\n\nPast pupils can find a public contact and a short account of the association here. Neither has been supplied yet.`,
  },
  development: {
    title: 'School development',
    summary: 'Sample. How a parent might support the school.',
    body: `${NOTE}\n\nThis page can explain development work and how to reach the school about it. It is not an appeal for money until the school writes one.`,
  },
  contact: {
    title: 'Contact',
    summary: 'Sample. The public office details will replace this block.',
    body: `${NOTE}\n\nAddress: Sample lane, Udunuwara\nTelephone: 011 000 0000\nEmail: office@example.com\n\nThese details are not the school’s real address or telephone.`,
  },
  privacy: {
    title: 'Privacy',
    summary: 'Sample. A privacy note for the public site.',
    body: `${NOTE}\n\nThe inquiry form stores the name, email address, and message a visitor chooses to send, so staff can reply. The site does not ask for student marks, home addresses, or private telephone numbers.\n\nThe school will replace this note with the privacy text it approves.`,
  },
}

export function samplePage(slug) {
  return samplePages[slug] || null
}

const BY_TYPE = {
  news: sampleNews,
  notice: sampleNotices,
  event: [...sampleEvents, ...samplePast],
  gallery: sampleAlbums,
  download: sampleDownloads,
}

export function sampleItem(type, slug) {
  return (BY_TYPE[type] || []).find((item) => item.slug === slug) || null
}

export function samplesFor(kind) {
  if (kind === 'notices') return sampleNotices
  if (kind === 'news') return sampleNews
  if (kind === 'events' || kind === 'calendar') return sampleEvents
  if (kind === 'past') return samplePast
  if (kind === 'gallery') return sampleAlbums
  if (kind === 'downloads') return sampleDownloads
  return []
}

export function missionFromBody(body) {
  const mark = 'Mission. '
  const at = String(body || '').indexOf(mark)
  if (at < 0) return ''
  return body.slice(at + mark.length).split('\n')[0].trim()
}
