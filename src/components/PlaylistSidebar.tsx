import { AudioLines, CheckCircle2, Lock } from 'lucide-react'
import { schoolConfig } from '../config/school'
import type { Lesson } from '../types/lesson'
import { CONTENT_TYPE_LABEL, cn } from '../lib/utils'

interface PlaylistSidebarProps {
  lessons: Lesson[]
  activeId: string
  watchedIds: Set<string>
  onSelect: (id: string) => void
  onLockedSelect: (lesson: Lesson) => void
}

export function PlaylistSidebar({
  lessons,
  activeId,
  watchedIds,
  onSelect,
  onLockedSelect,
}: PlaylistSidebarProps) {
  const { badge, badgeHint } = schoolConfig.paywall

  return (
    <aside className="lg:sticky lg:top-6 lg:w-[360px] lg:shrink-0">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface-elevated">
        <div className="border-b border-line px-4 py-3">
          <h2 className="font-display text-sm font-semibold text-ink">Следующие уроки</h2>
          <p className="mt-0.5 text-xs text-muted">Рекомендации по модулю</p>
        </div>

        <ul className="scrollbar-thin max-h-none space-y-0 overflow-y-auto lg:max-h-[calc(100vh-120px)]">
          {lessons.map((lesson) => {
            const active = lesson.id === activeId
            const completed = watchedIds.has(lesson.id)
            const locked = Boolean(lesson.isLocked)
            return (
              <li key={lesson.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => {
                    if (locked) onLockedSelect(lesson)
                    else onSelect(lesson.id)
                  }}
                  className={cn(
                    'flex w-full gap-3 p-3 text-left transition',
                    active
                      ? 'border-l-2 border-l-brand-600 bg-brand-50 dark:bg-brand-900/30'
                      : 'border-l-2 border-l-transparent hover:bg-surface',
                    locked && !active && 'opacity-95',
                  )}
                >
                  <div className="relative w-[100px] shrink-0 overflow-hidden rounded-lg bg-slate-900 sm:w-[118px]">
                    <div className="aspect-video">
                      <img
                        src={lesson.thumbnailUrl}
                        alt=""
                        className={cn('h-full w-full object-cover', locked && 'brightness-75')}
                      />
                    </div>
                    <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-white">
                      {lesson.duration}
                    </span>
                    {active && (
                      <span className="absolute inset-0 flex items-center justify-center bg-brand-900/35">
                        <AudioLines className="h-5 w-5 text-white" />
                      </span>
                    )}
                    {completed && !active && !locked && (
                      <span className="absolute left-1 top-1 rounded-full bg-emerald-600 p-0.5 text-white shadow">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                    {locked && (
                      <span className="absolute inset-0 flex items-center justify-center bg-slate-950/45">
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                          <Lock className="h-3 w-3" />
                          {badge}
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        {CONTENT_TYPE_LABEL[lesson.contentType]}
                      </span>
                      {locked && (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                          <Lock className="h-3 w-3" />
                          {badgeHint}
                        </span>
                      )}
                      {active ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700 dark:text-brand-300">
                          Смотрите сейчас
                        </span>
                      ) : completed && !locked ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Пройдено
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={cn(
                        'line-clamp-2 text-sm leading-snug',
                        active
                          ? 'font-semibold text-brand-900 dark:text-brand-100'
                          : 'font-medium text-ink',
                      )}
                    >
                      {lesson.title}
                    </p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
