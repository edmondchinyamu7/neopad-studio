export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'websites', label: 'Websites' },
  { id: 'apps', label: 'Apps & Software' },
  { id: 'ux-ui', label: 'UX/UI Design' },
];

export const STUDIO_DISCIPLINES = [
  {
    code: '01 · WDD',
    title: 'Websites & Platforms',
    detail: 'Fast, responsive web platforms structured around clarity, accessibility, and real utility.',
  },
  {
    code: '02 · SDD',
    title: 'Web & Mobile Apps',
    detail: 'Interactive applications with personal workflows, saved data, and focused daily tools.',
  },
  {
    code: '03 · UD',
    title: 'UX/UI Product Design',
    detail: 'Human-centered navigation, clean typography, and intuitive user journeys across devices.',
  },
  {
    code: '04 · CPD',
    title: 'Brand & Digital Presence',
    detail: 'Cohesive visual identities, digital storytelling, and tailored community platforms.',
  },
];

export const PROJECTS_CATALOG = [
  {
    id: 'ulimi-wa-malawi',
    categories: ['websites', 'ux-ui'],
    categoryLabel: 'Websites',
    departmentCode: 'WDD',
    departmentHref: '/wdd',
    consultationHref: '/consultation?project=website',
    liveUrl: 'https://malawian-agriculture.vercel.app',
    domainLabel: 'malawian-agriculture.vercel.app',
    sector: 'Agriculture & Information',
    title: 'Ulimi wa Malawi — Bilingual Farming & Market Guidance',
    summary:
      'A bilingual Chichewa and English agricultural web platform delivering crop guidance, seasonal farming calendars, market prices, weather updates, and pest management advice.',
    image: '/images/projects/project_ulimi_malawi_1795785505600.jpg',
    imageAlt: 'Ulimi wa Malawi bilingual agricultural guidance website preview',
    deliverables: [
      'Bilingual Chichewa & English interface',
      'Crop advisory, pest & disease guides',
      'Seasonal calendar & market price views',
    ],
    overview:
      'Built to make practical farming knowledge accessible across Malawi in both Chichewa and English—bringing crop planning, weather context, market prices, and pest guidance together in one responsive platform.',
  },
  {
    id: 'versefinder',
    categories: ['apps', 'ux-ui'],
    categoryLabel: 'Apps & Software',
    departmentCode: 'SDD',
    departmentHref: '/sdd',
    consultationHref: '/consultation?project=software',
    liveUrl: 'https://versefinder.vercel.app',
    domainLabel: 'versefinder.vercel.app',
    sector: 'Faith & Devotional App',
    title: 'VerseFinder — Scripture Discovery & Prayer Journal',
    summary:
      'A calm, focused web application helping users search verses, browse life topics, bookmark saved passages, keep a prayer journal, and follow 30-day reading plans.',
    image: '/images/projects/project_versefinder_app_1795785506821.jpg',
    imageAlt: 'VerseFinder scripture search and prayer journal web app preview',
    deliverables: [
      'Verse search & topic browsing',
      'Saved verses & personal prayer journal',
      '30-day guided reading experience',
    ],
    overview:
      'Designed around quiet readability and fast scripture lookup so visitors can find verses by topic or season, save meaningful passages, and maintain a structured prayer journal on any screen.',
  },
  {
    id: 'sci4o-science-for-all',
    categories: ['websites'],
    categoryLabel: 'Websites',
    departmentCode: 'WDD',
    departmentHref: '/wdd',
    consultationHref: '/consultation?project=website',
    liveUrl: 'https://sci4o-website.vercel.app',
    domainLabel: 'sci4o-website.vercel.app',
    sector: 'STEM Education & Community',
    title: 'SCI4O — Science For All STEM Initiative Platform',
    summary:
      'The official web platform for Science For All (SCI4O), connecting science clubs, schools, university chapters, and youth-led STEM outreach initiatives.',
    image: '/images/projects/project_sci4o_stem_1795785506888.jpg',
    imageAlt: 'SCI4O Science For All STEM community website preview',
    deliverables: [
      'Science club & chapter showcase',
      'School & university STEM initiative pages',
      'Responsive editorial structure for outreach',
    ],
    overview:
      'Created as a clear digital hub for SCI4O to present its mission, highlight school and university science chapters, and welcome students, educators, and partners into youth STEM programs.',
  },
];
