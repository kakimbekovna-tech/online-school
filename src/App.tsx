import {
  Moon,
  Sun,
  CalendarDays,
  Clock3,
  UserRound,
  Layers,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { LessonTabs } from './components/LessonTabs'
import { PaywallModal } from './components/PaywallModal'
import { PlaylistSidebar } from './components/PlaylistSidebar'
import { SiteFooter } from './components/SiteFooter'
import { Toast } from './components/Toast'
import { VideoPlayer, type VideoPlayerHandle } from './components/VideoPlayer'
import { applyAccentTheme, schoolConfig } from './config/school'
import { mockLessons } from './data/mockLessons'
import { useTheme } from './hooks/useTheme'
import {
  loadCommentsByLesson,
  loadWatchedIds,
  readDeepLink,
  saveUserComments,
  saveWatchedIds,
} from './lib/storage'
import type { Comment, Lesson, Timecode } from './types/lesson'
import { cn } from './lib/utils'

function findActiveTimecodeId(timecodes: Timecode[], currentTime: number): string | null {
  if (timecodes.length === 0) return null
  for (let i = 0; i < timecodes.length; i += 1) {
    const item = timecodes[i]
    const next = timecodes[i + 1]
    const end = next ? next.time : Number.POSITIVE_INFINITY
    if (currentTime >= item.time && currentTime < end) return item.id
  }
  return timecodes[0]?.id ?? null
}

function firstUnlockedId(): string {
  return mockLessons.find((l) => !l.isLocked)?.id ?? mockLessons[0].id
}

function initialLessonId(): string {
  const deep = readDeepLink()
  if (!deep.lessonId) return firstUnlockedId()
  const target = mockLessons.find((l) => l.id === deep.lessonId)
  if (target?.isLocked) return firstUnlockedId()
  return deep.lessonId
}

export default function App() {
  const { brand, features } = schoolConfig
  const { theme, toggleTheme } = useTheme()
  const deepLink = useRef(readDeepLink())
  const pendingSeek = useRef<number | null>(deepLink.current.time)
  const [activeLessonId, setActiveLessonId] = useState(initialLessonId)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [watchedIds, setWatchedIds] = useState<string[]>(() =>
    features.enableProgressTracking ? loadWatchedIds() : [],
  )
  const [commentsByLesson, setCommentsByLesson] = useState<Record<string, Comment[]>>(() =>
    loadCommentsByLesson(),
  )
  const [toast, setToast] = useState<string | null>(null)
  const [paywallLesson, setPaywallLesson] = useState<Lesson | null>(null)
  const playerRef = useRef<VideoPlayerHandle>(null)
  const paywallFromDeepLink = useRef(false)

  useEffect(() => {
    applyAccentTheme(brand.accentColor)
    document.title = `${brand.name} — уроки`
  }, [brand.accentColor, brand.name])

  useEffect(() => {
    const deep = deepLink.current
    if (!deep.lessonId || paywallFromDeepLink.current) return
    const target = mockLessons.find((l) => l.id === deep.lessonId)
    if (target?.isLocked) {
      paywallFromDeepLink.current = true
      setPaywallLesson(target)
      pendingSeek.current = null
    }
  }, [])

  const lesson = useMemo(
    () => mockLessons.find((l) => l.id === activeLessonId) ?? mockLessons[0],
    [activeLessonId],
  )

  const comments = commentsByLesson[lesson.id] ?? []
  const activeTimecodeId = findActiveTimecodeId(lesson.timecodes, currentTime)
  const watchedSet = useMemo(() => new Set(watchedIds), [watchedIds])
  const completedCount = watchedIds.filter((id) => mockLessons.some((l) => l.id === id)).length
  const isLessonCompleted = watchedSet.has(lesson.id)
  const progressPct = Math.round((completedCount / mockLessons.length) * 100)

  const markWatched = useCallback(
    (lessonId: string) => {
      if (!features.enableProgressTracking) return
      setWatchedIds((prev) => {
        if (prev.includes(lessonId)) return prev
        const next = [...prev, lessonId]
        saveWatchedIds(next)
        return next
      })
    },
    [features.enableProgressTracking],
  )

  useEffect(() => {
    if (!features.enableComments) return
    saveUserComments(commentsByLesson)
  }, [commentsByLesson, features.enableComments])

  useEffect(() => {
    if (pendingSeek.current == null) return
    const t = pendingSeek.current
    const trySeek = () => {
      const d = playerRef.current?.getDuration() ?? 0
      if (d > 0 || t === 0) {
        playerRef.current?.seekTo(t, false)
        setCurrentTime(t)
        pendingSeek.current = null
        return true
      }
      return false
    }
    if (trySeek()) return
    const id = window.setInterval(() => {
      if (trySeek()) window.clearInterval(id)
    }, 200)
    const timeout = window.setTimeout(() => window.clearInterval(id), 5000)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(timeout)
    }
  }, [lesson.id])

  const syncUrl = (lessonId: string, time?: number) => {
    const url = new URL(window.location.href)
    const index = mockLessons.findIndex((l) => l.id === lessonId)
    url.searchParams.set('lesson', String(index >= 0 ? index + 1 : lessonId))
    if (time != null && time > 0) url.searchParams.set('t', String(Math.floor(time)))
    else url.searchParams.delete('t')
    window.history.replaceState({}, '', url)
  }

  const handleLessonChange = (id: string) => {
    const target = mockLessons.find((l) => l.id === id)
    if (target?.isLocked) {
      setPaywallLesson(target)
      return
    }
    if (id === activeLessonId) return
    pendingSeek.current = null
    setActiveLessonId(id)
    setCurrentTime(0)
    setDuration(0)
    syncUrl(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLockedSelect = (lockedLesson: Lesson) => {
    setPaywallLesson(lockedLesson)
  }

  const handleTimeUpdate = (time: number, dur: number) => {
    setCurrentTime(time)
    if (dur > 0) {
      setDuration(dur)
      if (
        features.enableProgressTracking &&
        time / dur >= features.autoCompleteThreshold
      ) {
        markWatched(lesson.id)
      }
    }
  }

  const handleTimecodeSelect = (item: Timecode) => {
    playerRef.current?.seekTo(item.time, true)
    setCurrentTime(item.time)
    syncUrl(lesson.id, item.time)
  }

  const handleAddComment = (text: string) => {
    const next: Comment = {
      id: `local-${Date.now()}`,
      author: 'Вы',
      role: 'student',
      text,
      createdAt: new Date().toISOString(),
      likes: 0,
    }
    setCommentsByLesson((prev) => ({
      ...prev,
      [lesson.id]: [next, ...(prev[lesson.id] ?? [])],
    }))
  }

  const handleMarkComplete = () => {
    markWatched(lesson.id)
    setToast('Урок отмечен как пройденный')
  }

  const publishedLabel = new Date(lesson.publishedAt).toLocaleDateString(
    schoolConfig.currency.locale,
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  )

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-line bg-surface-elevated/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-xs font-bold tracking-wide text-white"
                aria-hidden
              >
                {brand.logoText}
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-semibold tracking-tight text-ink">
                  {brand.name}
                </p>
                <p className="truncate text-xs text-muted">{brand.tagline}</p>
              </div>
            </div>
            {features.enableDarkMode && (
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-ink transition hover:bg-surface"
                aria-label="Переключить тему"
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                <span className="hidden sm:inline">
                  {theme === 'light' ? 'Тёмная' : 'Светлая'}
                </span>
              </button>
            )}
          </div>

          {features.enableProgressTracking && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 text-xs text-muted">
                <span>
                  Пройдено {completedCount} из {mockLessons.length} уроков
                </span>
                <span className="font-medium text-brand-700 dark:text-brand-300">
                  {progressPct}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="min-w-0 flex-1 space-y-5">
            <VideoPlayer
              ref={playerRef}
              src={lesson.videoUrl}
              poster={lesson.thumbnailUrl}
              title={lesson.title}
              brandName={brand.name}
              onTimeUpdate={handleTimeUpdate}
            />

            <div className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {lesson.title}
                </h1>
                {features.enableProgressTracking && (
                  <button
                    type="button"
                    onClick={handleMarkComplete}
                    disabled={isLessonCompleted}
                    className={cn(
                      'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition',
                      isLessonCompleted
                        ? 'cursor-default border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200'
                        : 'border-line text-ink hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-brand-900/30',
                    )}
                  >
                    {isLessonCompleted ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Пройдено
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        Отметить урок пройденным
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-brand-600" />
                  {lesson.module}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" />
                  {publishedLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" />
                  {duration > 0
                    ? `${Math.floor(duration / 60)}:${String(Math.floor(duration % 60)).padStart(2, '0')}`
                    : lesson.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserRound className="h-4 w-4" />
                  {lesson.speaker}
                </span>
              </div>
            </div>

            <LessonTabs
              key={lesson.id}
              lesson={lesson}
              comments={comments}
              activeTimecodeId={activeTimecodeId}
              enableComments={features.enableComments}
              onTimecodeSelect={handleTimecodeSelect}
              onAddComment={handleAddComment}
              onCopied={setToast}
              onTabChange={() => {
                // Defer past the tab button's click-focus, then return
                // keyboard control to the player (Space / arrows / etc.).
                window.requestAnimationFrame(() => {
                  window.setTimeout(() => {
                    playerRef.current?.focus()
                  }, 0)
                })
              }}
            />
          </div>

          <PlaylistSidebar
            lessons={mockLessons}
            activeId={lesson.id}
            watchedIds={watchedSet}
            onSelect={handleLessonChange}
            onLockedSelect={handleLockedSelect}
          />
        </div>
      </main>

      <SiteFooter />
      <PaywallModal
        open={Boolean(paywallLesson)}
        lessonTitle={paywallLesson?.title}
        onClose={() => setPaywallLesson(null)}
      />
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  )
}
