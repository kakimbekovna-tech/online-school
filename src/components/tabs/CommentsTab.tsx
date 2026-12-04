import { Heart, Reply, Send } from 'lucide-react'
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import type { Comment } from '../../types/lesson'
import { ROLE_LABEL, cn, relativeTime } from '../../lib/utils'

interface CommentsTabProps {
  comments: Comment[]
  onAddComment: (text: string) => void
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

export function CommentsTab({ comments, onAddComment }: CommentsTabProps) {
  const [text, setText] = useState('')
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [localLikes, setLocalLikes] = useState<Record<string, number>>({})
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [text])

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    const value = text.trim()
    if (!value) return
    onAddComment(value)
    setText('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  const toggleLike = (id: string, base: number) => {
    setLiked((prev) => {
      const next = !prev[id]
      setLocalLikes((likes) => ({
        ...likes,
        [id]: base + (next ? 1 : 0),
      }))
      return { ...prev, [id]: next }
    })
  }

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="comment-input" className="sr-only">
          Ваш вопрос или комментарий
        </label>
        <textarea
          id="comment-input"
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          rows={2}
          placeholder="Задайте вопрос по уроку…"
          className="w-full resize-none rounded-xl border border-line bg-surface-elevated px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-900"
        />
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted">Ctrl / ⌘ + Enter — отправить</p>
          <button
            type="submit"
            disabled={!text.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2 text-sm font-medium text-white transition enabled:hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Отправить
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="text-sm text-muted">Пока нет вопросов — задайте первый.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => {
            const likes = localLikes[comment.id] ?? comment.likes
            const isLiked = liked[comment.id]
            return (
              <li
                key={comment.id}
                className="rounded-xl border border-line bg-surface-elevated p-3 sm:p-4"
              >
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800 dark:bg-brand-900/50 dark:text-brand-200">
                    {comment.avatarUrl ? (
                      <img
                        src={comment.avatarUrl}
                        alt=""
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      initials(comment.author)
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-ink">{comment.author}</span>
                      {comment.role !== 'student' && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                            comment.role === 'author'
                              ? 'bg-brand-600 text-white'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
                          )}
                        >
                          {ROLE_LABEL[comment.role]}
                        </span>
                      )}
                      <span className="text-xs text-muted">{relativeTime(comment.createdAt)}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/90">{comment.text}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-brand-700"
                      >
                        <Reply className="h-3.5 w-3.5" />
                        Ответить
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLike(comment.id, comment.likes)}
                        className={cn(
                          'inline-flex items-center gap-1.5 text-xs font-medium transition',
                          isLiked ? 'text-rose-600' : 'text-muted hover:text-rose-600',
                        )}
                      >
                        <Heart className={cn('h-3.5 w-3.5', isLiked && 'fill-current')} />
                        {likes}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
