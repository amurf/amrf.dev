import type { ImageMetadata } from 'astro'
import alphabeticalMockup from '../assets/images/alphabetical-mockup.jpg'
import calculatorMockup from '../assets/images/calculator-mockup.jpg'

export const SITE = {
  url: 'https://amrf.dev',
  name: 'Ashley Murphy',
  role: 'Senior Software Engineer',
  title: 'Ashley Murphy | Senior Software Engineer',
  description:
    'Portfolio of Ashley Murphy, a senior software engineer building high-performance web systems, local-first tools, and native mobile apps.',
  email: 'self@amrf.dev',
  ogImage: '/og-image.png',
  ogImageAlt: 'Ashley Murphy — Senior Software Engineer (amrf.dev)',
  links: {
    github: 'https://github.com/amurf',
    linkedin: 'https://www.linkedin.com/in/ashmurf/',
    kofi: 'https://ko-fi.com/amurf',
    tools: 'https://tools.amrf.dev',
    toolsRepo: 'https://github.com/amurf/tools',
  },
} as const

export const ICONS = {
  github:
    'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  apple:
    'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z',
  play: 'M5.25 3.062c-.276 0-.528.093-.72.247l11.455 11.455L20.4 12.24c.732-.408.732-1.072 0-1.48L5.94 3.284a1.053 1.053 0 0 0-.69-.222zm-.96.883c-.046.13-.07.275-.07.43v15.25c0 .155.024.3.07.43L15.225 12 4.29 3.945zm12.42 11.835L5.255 20.69c.192.154.444.247.72.247.24 0 .473-.08.69-.202l14.46-7.48-4.44-2.36z',
} as const

export interface PreviewTool {
  readonly route: string
  readonly name: string
  readonly iconPath: string
}

export interface MobileApp {
  readonly title: string
  readonly image: ImageMetadata
  readonly imageAlt: string
  readonly description: string
  readonly appStoreUrl?: string
  readonly googlePlayUrl?: string
}

export interface ExperienceItem {
  readonly role: string
  readonly company: string
  readonly startDate: string
  readonly startLabel: string
  readonly endDate?: string
  readonly endLabel: string
  readonly active?: boolean
  readonly tech: readonly string[]
}

export const TOOLS_PROJECT = {
  title: 'Tools',
  category: 'Web · Local-only',
  description:
    'Private, local-only browser tools for PDFs, images, documents, video, and encrypted links. Zero uploads, zero accounts, and offline PWA support.',
  url: SITE.links.tools,
  repoUrl: SITE.links.toolsRepo,
} as const

export const PREVIEW_TOOLS: readonly PreviewTool[] = [
  {
    route: '/pdf',
    name: 'PDF Organizer',
    iconPath: 'M4.5 2.5h5l3 3v8a1 1 0 01-1 1h-7a1 1 0 01-1-1v-10a1 1 0 011-1zM9.5 2.5v3h3',
  },
  {
    route: '/compress',
    name: 'Image Compress',
    iconPath: 'M3 6h3V3M13 10h-3v3M6 6L2 2M10 10l4 4',
  },
  {
    route: '/edit',
    name: 'Image Editor',
    iconPath: 'M5 2v9h9M2 5h9v9',
  },
  {
    route: '/lock',
    name: 'Secret Locker',
    iconPath: 'M4 7h8v6H4zM6 7V5a2 2 0 014 0v2',
  },
]

export const MOBILE_APPS: readonly MobileApp[] = [
  {
    title: 'Alphabetical',
    image: alphabeticalMockup,
    imageAlt: 'Alphabetical word puzzle mobile app mockup',
    description:
      'A fast-paced verbal word puzzle and ordering game designed to test cognitive agility and alphabetical reflexes. Solve grids, race the timer, and compete globally.',
  },
  {
    title: 'Calculator Game',
    image: calculatorMockup,
    imageAlt: 'Calculator Game mathematical logic puzzle mobile app mockup',
    description:
      'A minimalistic mathematical logic puzzle. Use a limited set of calculator operators to manipulate the starting value and hit the target number. Simple rules, deep strategies.',
  },
]

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    role: 'Senior Software Engineer II',
    company: 'Okendo',
    startDate: '2025-01',
    startLabel: 'Jan 2025',
    endLabel: 'Present',
    active: true,
    tech: [
      'Serverless',
      'Lambda',
      'SQS',
      'API Gateway',
      'Cognito',
      'DynamoDB',
      'Redshift',
      'Elasticsearch',
      'Vue 3',
      'React',
      'Remix',
      'Angular',
      'Shopify',
      'TypeScript',
      'D3',
      'Puppeteer',
      'Terraform',
    ],
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'Megaport',
    startDate: '2021-01',
    startLabel: 'Jan 2021',
    endDate: '2025-01',
    endLabel: 'Jan 2025',
    tech: [
      'Vue 3',
      'Vue 2',
      'Nuxt',
      'TypeScript',
      'Pinia',
      'Vite',
      'Tanstack Query',
      'Playwright',
      'Nx',
      'Tailwind',
      'Storybook',
      'GitLab CI',
      'Cognito',
    ],
  },
  {
    role: 'Senior Full Stack Developer',
    company: 'Logicly',
    startDate: '2010-12',
    startLabel: 'Dec 2010',
    endDate: '2021-01',
    endLabel: 'Jan 2021',
    tech: [
      'Vue 2',
      'AngularJS',
      'Ruby',
      'Python',
      'Perl',
      'Docker',
      'Postgres',
      'MySQL',
      'DynamoDB',
      'S3',
      'OpenAPI',
    ],
  },
]
