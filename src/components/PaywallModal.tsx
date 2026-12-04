import { Lock, MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import {
  formatPrice,
  purchaseMessage,
  schoolConfig,
  telegramLink,
  whatsAppLink,
} from '../config/school'

interface PaywallModalProps {
  open: boolean
  lessonTitle?: string
  onClose: () => void
}

export function PaywallModal({ open, lessonTitle, onClose }: PaywallModalProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const { brand, cta, paywall } = schoolConfig
  const message = purchaseMessage(lessonTitle)

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]"
        aria-label="Закрыть"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface-elevated shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-line bg-brand-50 px-5 py-4 dark:bg-brand-900/30">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                {brand.name} · {paywall.badge}
              </p>
              <h2 id={titleId} className="mt-0.5 font-display text-lg font-semibold text-ink">
                {paywall.title}
              </h2>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted transition hover:bg-white/70 hover:text-ink dark:hover:bg-white/10"
            aria-label="Закрыть окно"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          <p className="text-sm leading-relaxed text-muted">{paywall.subtitle}</p>

          {lessonTitle && (
            <p className="rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink">
              Урок: <span className="font-medium">{lessonTitle}</span>
            </p>
          )}

          <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 dark:border-brand-800 dark:bg-brand-900/25">
            <p className="text-sm font-medium text-ink">{cta.tariffName}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-brand-700 dark:text-brand-300">
              {formatPrice(cta.coursePrice)}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={whatsAppLink(message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={telegramLink(message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition hover:border-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/30"
            >
              <Send className="h-4 w-4" />
              Telegram @{cta.managerTelegram.replace(/^@/, '')}
            </a>
          </div>

          <p className="text-center text-[11px] leading-relaxed text-muted">
            Менеджер получит сообщение: «{message}»
          </p>
        </div>
      </div>
    </div>
  )
}
