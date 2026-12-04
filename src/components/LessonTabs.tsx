import { useState } from 'react'
import type { Comment, Lesson, Timecode } from '../types/lesson'
import { cn, pluralize } from '../lib/utils'
import { CommentsTab } from './tabs/CommentsTab'
import { MaterialsTab } from './tabs/MaterialsTab'
import { SummaryTab } from './tabs/SummaryTab'

type TabId = 'summary' | 'materials' | 'comments'

interface LessonTabsProps {
  lesson: Lesson
  comments: Comment[]
  activeTimecodeId: string | null
  enableComments?: boolean
  onTimecodeSelect: (item: Timecode) => void
  onAddComment: (text: string) => void
  onCopied?: (message: string) => void
  /** Keep keyboard shortcuts on the player after a tab click steals focus. */
  onTabChange?: (tab: TabId) => void
}

const BASE_TABS: { id: TabId; label: string }[] = [
  { id: 'summary', label: 'Конспект' },
  { id: 'materials', label: 'Материалы' },
  { id: 'comments', label: 'Вопросы' },
]

export function LessonTabs({
  lesson,
  comments,
  activeTimecodeId,
  enableComments = true,
  onTimecodeSelect,
  onAddComment,
  onCopied,
  onTabChange,
}: LessonTabsProps) {
  const tabs = enableComments
    ? BASE_TABS
    : BASE_TABS.filter((t) => t.id !== 'comments')
  const [tab, setTab] = useState<TabId>('summary')
  const safeTab = tabs.some((t) => t.id === tab) ? tab : 'summary'

  const selectTab = (id: TabId) => {
    setTab(id)
    onTabChange?.(id)
  }

  return (
    <section className="rounded-2xl border border-line bg-surface-elevated">
      <div
        role="tablist"
        aria-label="Разделы урока"
        className="scrollbar-thin flex gap-1 overflow-x-auto border-b border-line px-2 pt-2 sm:px-3"
      >
        {tabs.map((item) => {
          const active = safeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(item.id)}
              className={cn(
                'relative shrink-0 whitespace-nowrap rounded-t-lg px-3 py-2.5 text-sm font-medium transition',
                active
                  ? 'text-brand-700 dark:text-brand-300'
                  : 'text-muted hover:text-ink',
              )}
            >
              <span className="inline-flex items-center gap-2">
                {item.label}
                {item.id === 'materials' && (
                  <span className="hidden text-muted sm:inline">и ссылки</span>
                )}
                {item.id === 'comments' && (
                  <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-800 dark:bg-brand-900/50 dark:text-brand-200">
                    {comments.length}
                  </span>
                )}
              </span>
              {active && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-600" />
              )}
            </button>
          )
        })}
      </div>

      <div className="p-4 sm:p-5" role="tabpanel">
        {safeTab === 'summary' && (
          <SummaryTab
            html={lesson.summary.html}
            timecodes={lesson.timecodes}
            activeTimecodeId={activeTimecodeId}
            lessonId={lesson.id}
            onTimecodeSelect={onTimecodeSelect}
            onCopied={onCopied}
          />
        )}
        {safeTab === 'materials' && <MaterialsTab materials={lesson.materials} />}
        {safeTab === 'comments' && enableComments && (
          <CommentsTab comments={comments} onAddComment={onAddComment} />
        )}
      </div>

      {safeTab === 'comments' && comments.length > 0 && (
        <p className="sr-only">
          {comments.length}{' '}
          {pluralize(comments.length, 'комментарий', 'комментария', 'комментариев')}
        </p>
      )}
    </section>
  )
}
