import type { Comment } from '../types/lesson'
import { mockLessons } from '../data/mockLessons'

const WATCHED_KEY = 'os-watched-lessons'
const COMMENTS_KEY = 'os-lesson-comments'
const PLAYBACK_KEY = 'os-playback-prefs'

export interface PlaybackPrefs {
  volume: number
  muted: boolean
  speed: number
}

const DEFAULT_PLAYBACK: PlaybackPrefs = {
  volume: 0.9,
  muted: false,
  speed: 1,
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadWatchedIds(): string[] {
  const stored = localStorage.getItem(WATCHED_KEY)
  if (stored == null) {
    const seeded = mockLessons.filter((l) => l.watched || l.progress >= 1).map((l) => l.id)
    saveWatchedIds(seeded)
    return seeded
  }
  const ids = readJson<string[]>(WATCHED_KEY, [])
  return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []
}

export function saveWatchedIds(ids: string[]): void {
  localStorage.setItem(WATCHED_KEY, JSON.stringify([...new Set(ids)]))
}

export function loadCommentsByLesson(): Record<string, Comment[]> {
  const stored = readJson<Record<string, Comment[]>>(COMMENTS_KEY, {})
  const merged: Record<string, Comment[]> = {}

  for (const lesson of mockLessons) {
    const extras = Array.isArray(stored[lesson.id]) ? stored[lesson.id] : []
    const baseIds = new Set(lesson.comments.map((c) => c.id))
    const userOnly = extras.filter((c) => c && typeof c.id === 'string' && !baseIds.has(c.id))
    merged[lesson.id] = [...userOnly, ...lesson.comments]
  }

  return merged
}

/** Persist only user-authored comments (local-* ids), keyed by lessonId. */
export function saveUserComments(commentsByLesson: Record<string, Comment[]>): void {
  const payload: Record<string, Comment[]> = {}
  for (const [lessonId, list] of Object.entries(commentsByLesson)) {
    const userComments = list.filter((c) => c.id.startsWith('local-'))
    if (userComments.length > 0) payload[lessonId] = userComments
  }
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(payload))
}

export function loadPlaybackPrefs(): PlaybackPrefs {
  const prefs = readJson<Partial<PlaybackPrefs>>(PLAYBACK_KEY, {})
  return {
    volume:
      typeof prefs.volume === 'number' && prefs.volume >= 0 && prefs.volume <= 1
        ? prefs.volume
        : DEFAULT_PLAYBACK.volume,
    muted: Boolean(prefs.muted),
    speed:
      typeof prefs.speed === 'number' && prefs.speed > 0 ? prefs.speed : DEFAULT_PLAYBACK.speed,
  }
}

export function savePlaybackPrefs(prefs: PlaybackPrefs): void {
  localStorage.setItem(PLAYBACK_KEY, JSON.stringify(prefs))
}

export function resolveLessonIdFromQuery(raw: string | null): string | null {
  if (!raw) return null
  const byId = mockLessons.find((l) => l.id === raw)
  if (byId) return byId.id

  const asIndex = Number(raw)
  if (Number.isInteger(asIndex) && asIndex >= 1 && asIndex <= mockLessons.length) {
    return mockLessons[asIndex - 1].id
  }

  const zeroBased = Number(raw)
  if (Number.isInteger(zeroBased) && zeroBased >= 0 && zeroBased < mockLessons.length) {
    return mockLessons[zeroBased].id
  }

  return null
}

export function lessonQueryValue(lessonId: string): string {
  const index = mockLessons.findIndex((l) => l.id === lessonId)
  return index >= 0 ? String(index + 1) : lessonId
}

export function buildShareUrl(lessonId: string, timeSeconds: number): string {
  const url = new URL(window.location.href)
  url.searchParams.set('lesson', lessonQueryValue(lessonId))
  url.searchParams.set('t', String(Math.floor(timeSeconds)))
  return url.toString()
}

export function readDeepLink(): { lessonId: string | null; time: number | null } {
  const params = new URLSearchParams(window.location.search)
  const lessonId = resolveLessonIdFromQuery(params.get('lesson'))
  const tRaw = params.get('t')
  const time = tRaw != null && tRaw !== '' ? Number(tRaw) : null
  return {
    lessonId,
    time: time != null && Number.isFinite(time) && time >= 0 ? time : null,
  }
}
