export type PathwayAccent = 'cobalt' | 'leaf' | 'amber'

export type Course = {
  id: string
  pathwayId: string
  title: string
  collection: string
  summary: string
  videoCount?: string
  topics: string[]
  type: 'course' | 'learning unit'
  thumbnail: string
  thumbnailAlt: string
  objectPosition?: string
  accessibilityFormats: string[]
}

export type Pathway = {
  id: string
  number: string
  title: string
  shortTitle: string
  description: string
  accent: PathwayAccent
  icon: string
  note?: string
  courses: Course[]
}

export type LibraryItem = {
  title: string
  category: string
  href: string
}

export type Partner = {
  name: string
  logo: string
  href: string
}

export const ORIENTATION_VIDEO = {
  youtubeId: 'MGGGcwrP0a4',
  startSeconds: 14,
  title: 'Welcome to DEAFOP Shule — Orientation',
  caption: 'A quick tour of how to browse pathways, watch KSL-accessible lessons, and learn at your own pace.',
  poster: '/assets/world/campus-arrival-poster.webp',
  posterAlt: 'Learners arriving at a bright, welcoming Kenyan learning campus',
  formats: ['KSL video', 'Captions', 'Transcript noted per lesson'],
}

export const pathways: Pathway[] = [
  {
    id: 'life-career',
    number: '01',
    title: 'Life skills & career readiness',
    shortTitle: 'Life & career',
    description: 'Build confidence, work with others, and explore what comes next.',
    accent: 'cobalt',
    icon: '↗',
    courses: [
      {
        id: 'sports-life-skills',
        pathwayId: 'life-career',
        title: 'Sports Life Skills',
        collection: 'Life & Employability Skills',
        summary:
          'A video collection covering confidence, teamwork, leadership, decision-making, career exploration, and earning through skills.',
        videoCount: '10 videos listed',
        topics: [
          'Self-mastery',
          'Self-confidence',
          'Teamwork',
          'Leadership & responsibility',
          'Smart decision-making',
          'Time management',
          'Career exploration',
          'Entrepreneurship through skills',
        ],
        type: 'course',
        thumbnail: '/assets/world/sports-practice.webp',
        thumbnailAlt: 'Learners practising teamwork and leadership together on a sunlit sports field',
        objectPosition: '50% 16%',
        accessibilityFormats: ['KSL video', 'Captions', 'Transcript'],
      },
      {
        id: 'basic-digital-skills',
        pathwayId: 'life-career',
        title: 'Basic Digital Skills',
        collection: 'Life & Employability Skills',
        summary: 'Practical digital learning, communication, content creation, and job-search topics.',
        videoCount: '6 videos listed',
        topics: [
          'Digital confidence, access & safety',
          'Digital tools for learning',
          'Creating digital content',
          'Digital communication',
          'Digital selling and job search',
        ],
        type: 'course',
        thumbnail: '/assets/world/technology-learning.webp',
        thumbnailAlt: 'Learners collaborating with digital tools at a bright learning bench',
        objectPosition: '50% 35%',
        accessibilityFormats: ['KSL video', 'Captions', 'Transcript'],
      },
    ],
  },
  {
    id: 'vocational-emerging',
    number: '02',
    title: 'Vocational & emerging skills',
    shortTitle: 'Vocational skills',
    description: 'Learn by making, practising, and turning useful skills into something real.',
    accent: 'leaf',
    icon: '◈',
    courses: [
      {
        id: 'pastry-life-skills',
        pathwayId: 'vocational-emerging',
        title: 'Pastry Life Skills',
        collection: 'Life & Employability Skills',
        summary: 'Video lessons on baking foundations, techniques, decoration, and developing a baking idea.',
        videoCount: '10 videos listed',
        topics: [
          'Introduction to pastry and baking',
          'Baking ingredients',
          'Mixing methods',
          'Sponge cake',
          'Low-cost baking equipment',
          'Cake decoration',
          'Pitching a baking idea',
        ],
        type: 'course',
        thumbnail: '/assets/world/pastry-enterprise.webp',
        thumbnailAlt: 'Learners practising baking and cake decoration in a sunlit kitchen workshop',
        objectPosition: '50% 35%',
        accessibilityFormats: ['KSL video', 'Captions', 'Transcript'],
      },
      {
        id: 'detergent-making',
        pathwayId: 'vocational-emerging',
        title: 'Detergent Making',
        collection: 'Life & Employability Skills',
        summary:
          'A practical video collection covering materials, measurements, mixing, packaging, and formulations.',
        videoCount: '7 videos listed',
        topics: [
          'Introduction to detergent formulation',
          'Raw materials',
          'Disinfectant',
          'Liquid detergent',
          'Measurement and mixing',
          'Packaging',
        ],
        type: 'course',
        thumbnail: '/assets/world/campus-connection-poster.webp',
        thumbnailAlt: 'Learners sharing practical hands-on craft and vocational work together',
        objectPosition: '50% 30%',
        accessibilityFormats: ['KSL video', 'Captions', 'Transcript'],
      },
    ],
  },
  {
    id: 'entrepreneurship-income',
    number: '03',
    title: 'Entrepreneurship & income readiness',
    shortTitle: 'Business & income',
    description: 'Explore how skills, ideas, and digital tools can connect to income opportunities.',
    accent: 'amber',
    icon: '✦',
    note: 'These are related learning units from existing library collections, not a separate standalone course list.',
    courses: [
      {
        id: 'earning-through-skills',
        pathwayId: 'entrepreneurship-income',
        title: 'Entrepreneurship & Earning Through Skills',
        collection: 'Sports Life Skills',
        summary: 'A learning unit listed within the Sports Life Skills collection.',
        topics: ['Entrepreneurship', 'Earning through skills'],
        type: 'learning unit',
        thumbnail: '/assets/world/sports-practice.webp',
        thumbnailAlt: 'Learners discussing skills and career opportunities outdoors',
        objectPosition: '45% 28%',
        accessibilityFormats: ['KSL video', 'Captions'],
      },
      {
        id: 'pitching-baking-idea',
        pathwayId: 'entrepreneurship-income',
        title: 'Pitching Your Baking Idea & Next Steps',
        collection: 'Pastry Life Skills',
        summary: 'A learning unit listed within the Pastry Life Skills collection.',
        topics: ['Presenting a baking idea', 'Next steps'],
        type: 'learning unit',
        thumbnail: '/assets/world/pastry-enterprise.webp',
        thumbnailAlt: 'Learners presenting finished pastry work as a small business idea',
        objectPosition: '52% 35%',
        accessibilityFormats: ['KSL video', 'Captions'],
      },
      {
        id: 'digital-selling-and-job-search',
        pathwayId: 'entrepreneurship-income',
        title: 'Digital Selling, Job Search & Professional Identity',
        collection: 'Basic Digital Skills',
        summary: 'A learning unit listed within the Basic Digital Skills collection.',
        topics: ['Digital selling', 'Job search', 'Professional identity'],
        type: 'learning unit',
        thumbnail: '/assets/world/technology-learning.webp',
        thumbnailAlt: 'Learners using laptops to build digital profiles and explore work opportunities',
        objectPosition: '48% 35%',
        accessibilityFormats: ['KSL video', 'Captions'],
      },
    ],
  },
]

export const allCourses: Course[] = pathways.flatMap((pathway) => pathway.courses)

export const additionalLibraryItems: LibraryItem[] = [
  {
    title: 'Form 4 Agriculture',
    category: 'Academic Learning',
    href: 'https://shule.deafopkenya.org/academic-learning/',
  },
  {
    title: 'Form 4 Biology',
    category: 'Academic Learning',
    href: 'https://shule.deafopkenya.org/academic-learning/',
  },
  {
    title: 'Form 4 Computer Studies',
    category: 'Academic Learning',
    href: 'https://shule.deafopkenya.org/academic-learning/',
  },
  {
    title: 'Form 4 KSL',
    category: 'Academic Learning',
    href: 'https://shule.deafopkenya.org/academic-learning/',
  },
  {
    title: 'Kenyan Sign Language vocabulary & reference videos',
    category: 'Language & Communication',
    href: 'https://shule.deafopkenya.org/language-communication/',
  },
  {
    title: 'City Girl (Seasons 1 & 2) and Silent Cry',
    category: 'CSE Learning Media',
    href: 'https://shule.deafopkenya.org/cse-learning-media/',
  },
]

export const partners: Partner[] = [
  { name: 'Dovetail Impact', logo: '/assets/partners/dovetail.png', href: 'https://dovetailimpact.org/' },
  { name: 'Voice', logo: '/assets/partners/voice.png', href: 'https://voice.global/' },
  { name: 'AmplifyChange', logo: '/assets/partners/amplifychange.png', href: 'https://amplifychange.org/' },
  { name: 'UAF-Africa', logo: '/assets/partners/uaf-africa.png', href: 'https://www.uaf-africa.org/' },
  { name: 'Safaricom Foundation', logo: '/assets/partners/safaricom-foundation.png', href: 'https://www.safaricomfoundation.org/' },
  { name: 'Metis Collective', logo: '/assets/partners/metis-collective.png', href: 'https://www.metiscollective.org/' },
  { name: 'Mighty Ally', logo: '/assets/partners/mighty-ally.png', href: 'https://mightyally.org/' },
  { name: 'EdTech Hub', logo: '/assets/partners/edtech-hub.png', href: 'https://edtechhub.org/' },
  { name: 'Empow-Her', logo: '/assets/partners/empow-her.png', href: 'https://empow-her.com/' },
  { name: 'AT Innovate Now', logo: '/assets/partners/at-innovate-now.png', href: 'https://atinnovatenow.com/' },
  { name: 'The Pollination Project', logo: '/assets/partners/pollination-project.png', href: 'https://thepollinationproject.org/' },
]
