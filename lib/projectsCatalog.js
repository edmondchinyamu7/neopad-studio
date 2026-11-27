export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'websites', label: 'Websites' },
  { id: 'apps', label: 'Apps & Software' },
  { id: 'ux-ui', label: 'UX/UI Design' },
  { id: 'branding', label: 'Branding & Print' },
];

export const STUDIO_DISCIPLINES = [
  {
    code: '01 · WDD',
    title: 'Websites & Commerce',
    detail: 'Custom company platforms, e-commerce stores, and SEO-ready web experiences.',
  },
  {
    code: '02 · SDD',
    title: 'Web & Mobile Apps',
    detail: 'iOS, Android, and bespoke operational software engineered around real workflows.',
  },
  {
    code: '03 · UD',
    title: 'UX/UI Product Design',
    detail: 'Research-backed wireframes, Figma prototypes, and scalable interface systems.',
  },
  {
    code: '04 · CPD',
    title: 'Brand & Publications',
    detail: 'Visual identities, editorial layouts, and campaign systems for digital and print.',
  },
];

export const PROJECTS_CATALOG = [
  {
    id: 'kestrel-commerce-web',
    featured: true,
    category: 'websites',
    categoryLabel: 'Websites',
    departmentCode: 'WDD',
    departmentHref: '/wdd',
    consultationHref: '/consultation?project=website',
    year: '2026',
    timeline: '5 Weeks',
    sector: 'Retail & Architecture',
    title: 'Kestrel Living — Multi-Currency Commerce & Editorial Storefront',
    summary:
      'A fast, conversion-focused storefront combining editorial product storytelling with streamlined mobile checkout and inventory sync.',
    image: '/images/projects/project_website_commerce_1795784918462.jpg',
    imageAlt: 'Kestrel Living minimalist commerce website displayed on a studio monitor',
    deliverables: [
      'Custom Next.js storefront & product configurator',
      'Mobile-first checkout & payment gateway integration',
      'Technical SEO schema & Core Web Vitals optimization',
    ],
    challenge:
      'Customers struggled with slow catalog browsing on mobile networks and a fragmented multi-step checkout that caused high cart abandonment.',
    approach:
      'We re-architected the storefront with lightweight server-rendered pages, clean typographic hierarchy, and a single-screen mobile checkout flow.',
    outcome:
      'Delivered sub-second page transitions, simpler catalog updates for the internal team, and a measurable lift in completed mobile orders.',
  },
  {
    id: 'malawi-pay-mobile',
    featured: false,
    category: 'apps',
    categoryLabel: 'Apps & Software',
    departmentCode: 'SDD',
    departmentHref: '/sdd',
    consultationHref: '/consultation?project=software',
    year: '2026',
    timeline: '8 Weeks',
    sector: 'Fintech & Payments',
    title: 'ZikoPay — Merchant Collections & Expense Mobile App',
    summary:
      'Cross-platform iOS and Android companion app enabling small businesses to reconcile daily collections, receipts, and supplier payouts.',
    image: '/images/projects/project_mobile_fintech_app_1795784918565.jpg',
    imageAlt: 'ZikoPay mobile payments application interface displayed on a smartphone',
    deliverables: [
      'iOS & Android mobile application build',
      'Offline-tolerant transaction queue & sync',
      'Instant receipt generation & ledger export',
    ],
    challenge:
      'Field merchants needed reliable payment tracking in low-connectivity areas without wrestling with desktop spreadsheets at the end of the day.',
    approach:
      'Designed an offline-first mobile architecture paired with high-contrast ledger screens optimized for quick one-handed thumb navigation.',
    outcome:
      'Replaced manual paper reconciliation with real-time cashflow visibility across field teams and branch managers.',
  },
  {
    id: 'clarity-design-system',
    featured: false,
    category: 'ux-ui',
    categoryLabel: 'UX/UI Design',
    departmentCode: 'UD',
    departmentHref: '/ud',
    consultationHref: '/consultation?project=design',
    year: '2026',
    timeline: '4 Weeks',
    sector: 'Enterprise SaaS',
    title: 'Verve Health — Patient Portal UX Audit & Design System',
    summary:
      'End-to-end UX research, clickable Figma prototype, and accessible component library unifying appointment booking and clinician workflows.',
    image: '/images/projects/project_uxui_design_system_1795784920290.jpg',
    imageAlt: 'UX/UI wireframes, typography grids, and design system boards on a studio desk',
    deliverables: [
      'Usability audit & patient journey mapping',
      'WCAG AA accessible component tokens in Figma',
      'Interactive clickable prototype for stakeholder testing',
    ],
    challenge:
      'Patients abandoned digital appointment booking due to confusing form labels, inconsistent screens, and poor mobile readability.',
    approach:
      'Conducted task-completion audits, simplified booking into three clear steps, and built a unified design token library for engineers.',
    outcome:
      'Cut booking completion friction in half during usability testing and gave the engineering team reusable UI specifications.',
  },
  {
    id: 'meridian-ops-portal',
    featured: false,
    category: 'apps',
    categoryLabel: 'Apps & Software',
    departmentCode: 'SDD',
    departmentHref: '/sdd',
    consultationHref: '/consultation?project=software',
    year: '2025',
    timeline: '10 Weeks',
    sector: 'Logistics & Operations',
    title: 'Meridian Fleet — Dispatch & Client Operations Web Portal',
    summary:
      'Bespoke full-stack web platform consolidating job scheduling, client approvals, invoice tracking, and role-based team permissions.',
    image: '/images/projects/project_saas_platform_1795784920408.jpg',
    imageAlt: 'Meridian Fleet web operations portal shown on a laptop in a natural light studio',
    deliverables: [
      'Role-based admin & client portal architecture',
      'Automated dispatch scheduling & status tracking',
      'PostgreSQL reporting views & CSV exports',
    ],
    challenge:
      'Dispatch coordinators were juggling disconnected messaging threads, email attachments, and manual status sheets across departments.',
    approach:
      'Built a centralized web portal with clean tabular data views, audit-logged updates, and direct client status visibility.',
    outcome:
      'Eliminated duplicate data entry across operations and established a single source of truth for active client deliveries.',
  },
  {
    id: 'solis-corporate-web',
    featured: false,
    category: 'websites',
    categoryLabel: 'Websites',
    departmentCode: 'WDD',
    departmentHref: '/wdd',
    consultationHref: '/consultation?project=website',
    year: '2025',
    timeline: '3 Weeks',
    sector: 'Advisory & Consulting',
    title: 'Solis Advisory — Corporate Presence & Consultation Funnel',
    summary:
      'Authoritative B2B consultancy website structured around sector capabilities, case briefs, and an integrated inquiry routing flow.',
    image: '/images/projects/neopad_projects_hero_1795784917879.jpg',
    imageAlt: 'Solis Advisory corporate website preview on a minimalist architectural desk',
    deliverables: [
      'Editorial brand storytelling & service architecture',
      'Interactive consultation intake & routing',
      'Performance & search metadata optimization',
    ],
    challenge:
      'Prospective enterprise clients could not quickly understand the firm’s advisory scope or book scoped discovery calls online.',
    approach:
      'Paired crisp editorial layouts with structured service pathways and a guided inquiry experience tailored to executive buyers.',
    outcome:
      'Positioned the firm with a credible digital flagship and streamlined incoming consultation briefs.',
  },
  {
    id: 'lumen-brand-publication',
    featured: false,
    category: 'branding',
    categoryLabel: 'Branding & Print',
    departmentCode: 'CPD',
    departmentHref: '/cpd',
    consultationHref: '/consultation?project=creative',
    year: '2025',
    timeline: '4 Weeks',
    sector: 'Cultural & Publishing',
    title: 'Lumen Collective — Brand Identity & Annual Publication System',
    summary:
      'Cohesive visual identity, typography system, print collateral, and responsive digital publication reader for an annual conference.',
    image: '/images/projects/project_brand_publication_1795784920671.jpg',
    imageAlt: 'Lumen Collective charcoal and metallic gold brand stationery alongside a digital tablet layout',
    deliverables: [
      'Logo mark, color hierarchy & brand guidelines',
      'Print-ready conference programme & stationery',
      'Digital editorial edition for tablet and desktop',
    ],
    challenge:
      'The organization’s print materials and digital announcements felt disconnected, diluting recognition across partner channels.',
    approach:
      'Unified print and screen around one geometric grid, warm metallic accents, and disciplined editorial typography.',
    outcome:
      'Delivered a consistent identity kit ready for press production, event banners, and future digital editions.',
  },
];
