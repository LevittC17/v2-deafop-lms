export type TranscriptLine = {
  id: string
  time: string
  cue: string
  text: string
}

export type JourneyStep = {
  number: string
  title: string
  summary: string
  accent: 'cobalt' | 'leaf' | 'amber'
  badge: string
}

export const SAMPLE_LESSON = {
  courseTitle: 'Basic Digital Skills',
  lessonTitle: 'Lesson 2 · Digital tools for learning',
  sceneImage: '/assets/world/technology-learning.webp',
  sceneAlt: 'Learners exploring digital tools together at a bright learning bench',
  kslImage: '/assets/world/campus-connection-poster.webp',
  kslAlt: 'Kenyan Sign Language presenter window preview',
}

export const transcriptLines: TranscriptLine[] = [
  {
    id: 'line-1',
    time: '0:00',
    cue: 'Welcome & goal',
    text: 'Welcome to Lesson 2. Today we explore free digital tools that help you take notes and organise your learning.',
  },
  {
    id: 'line-2',
    time: '0:24',
    cue: 'Visual workspace',
    text: 'Notice how each tool uses clear icons and short labels—you can follow every step visually without sound.',
  },
  {
    id: 'line-3',
    time: '0:52',
    cue: 'Practice task',
    text: 'Pause any time to practise on your phone or computer. You can replay a KSL clip or click any transcript line to jump back.',
  },
  {
    id: 'line-4',
    time: '1:18',
    cue: 'Next step',
    text: 'When you finish the video, try the short module check. If you want more practice, Shule guides you straight to a review.',
  },
]

export const journeySteps: JourneyStep[] = [
  {
    number: '01',
    title: 'Guided self-check',
    summary: 'See what you already know and pick a comfortable starting point. Review paths are always open—never locked out.',
    accent: 'cobalt',
    badge: 'Supportive start',
  },
  {
    number: '02',
    title: 'KSL-first lessons',
    summary: 'Learn visually with KSL video, toggleable captions, and clickable transcripts designed for low-bandwidth playback.',
    accent: 'leaf',
    badge: 'Deaf-first player',
  },
  {
    number: '03',
    title: 'Plain-language checks',
    summary: 'Confirm key ideas with short visual module checks, clear feedback, and unlimited retries at your own pace.',
    accent: 'cobalt',
    badge: 'Clear feedback',
  },
  {
    number: '04',
    title: 'Certificate & CV builder',
    summary: 'Turn completed courses into a verified certificate and a clean starter CV once your learner profile is connected.',
    accent: 'amber',
    badge: 'Career outcome',
  },
]
