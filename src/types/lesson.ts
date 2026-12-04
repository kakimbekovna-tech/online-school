export type ContentType = 'lesson' | 'masterclass' | 'case'

export type UserRole = 'student' | 'curator' | 'author'

export interface Timecode {
  id: string
  time: number
  formattedTime: string
  title: string
}

export interface Material {
  id: string
  title: string
  type: 'pdf' | 'notion' | 'figma' | 'checklist' | 'other'
  size: string
  url: string
}

export interface Comment {
  id: string
  author: string
  role: UserRole
  avatarUrl?: string
  text: string
  createdAt: string
  likes: number
  replies?: Comment[]
}

export interface LessonSummary {
  html: string
}

export interface Lesson {
  id: string
  title: string
  module: string
  publishedAt: string
  duration: string
  durationSeconds: number
  speaker: string
  contentType: ContentType
  videoUrl: string
  thumbnailUrl: string
  watched: boolean
  progress: number
  /** Demo flag for paid / PRO content (visual badge only for now). */
  isLocked?: boolean
  /** Short lesson overview shown in the «Описание» tab. */
  description: string
  timecodes: Timecode[]
  summary: LessonSummary
  materials: Material[]
  comments: Comment[]
}
