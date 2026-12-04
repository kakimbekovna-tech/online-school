import { Check, Clock, Link2 } from 'lucide-react'
import { useState } from 'react'
import type { Timecode } from '../types/lesson'
import { cn } from '../lib/utils'
import { buildShareUrl } from '../lib/storage'

interface TimecodesListProps {
  items: Timecode[]
  activeId: string | null
  lessonId: string
  onSelect: (item: Timecode) => void
  onCopied?: (message: string) => void
}

export function TimecodesList({
  items,
  activeId,
  lessonId,
  onSelect,
  onCopied,
}: TimecodesListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  if (items.length === 0) {
    return (
      <p className="text-sm text-muted">Для этого урока таймкоды пока не добавлены.</p>
    )
  }

  const share = async (item: Timecode) => {
    const url = buildShareUrl(lessonId, item.time)
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(item.id)
      onCopied?.('Скопировано')
      window.setTimeout(() => setCopiedId((id) => (id === item.id ? null : id)), 1800)
    } catch {
      onCopied?.('Не удалось скопировать')
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm font-medium text-ink">
        <Clock className="h-4 w-4 text-brand-600" />
        Таймкоды
      </div>
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface-elevated">
        {items.map((item) => {
          const active = item.id === activeId
          return (
            <li key={item.id}>
              <div
                className={cn(
                  'flex items-start gap-1 transition hover:bg-brand-50 dark:hover:bg-brand-900/30',
                  active && 'bg-brand-50 dark:bg-brand-900/40',
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="flex min-w-0 flex-1 items-start gap-3 px-3 py-3 text-left"
                >
                  <span
                    className={cn(
                      'mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums',
                      active
                        ? 'bg-brand-600 text-white'
                        : 'bg-surface text-muted',
                    )}
                  >
                    {item.formattedTime}
                  </span>
                  <span
                    className={cn(
                      'text-sm leading-snug',
                      active ? 'font-medium text-brand-800 dark:text-brand-200' : 'text-ink',
                    )}
                  >
                    {item.title}
                  </span>
                </button>

                {active && (
                  <button
                    type="button"
                    onClick={() => void share(item)}
                    className="mr-2 mt-2 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-medium text-brand-700 transition hover:bg-brand-100 dark:text-brand-300 dark:hover:bg-brand-900/50"
                    title="Поделиться таймкодом"
                    aria-label="Поделиться таймкодом"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Link2 className="h-3.5 w-3.5" />
                    )}
                    <span className="hidden sm:inline">
                      {copiedId === item.id ? 'Скопировано' : 'Поделиться'}
                    </span>
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
