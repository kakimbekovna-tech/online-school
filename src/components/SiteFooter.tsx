import { MessageCircle, Send } from 'lucide-react'
import {
  formatPrice,
  purchaseMessage,
  schoolConfig,
  telegramLink,
  whatsAppLink,
} from '../config/school'

export function SiteFooter() {
  const { brand, cta } = schoolConfig
  const message = purchaseMessage()

  return (
    <footer className="mt-10 border-t border-line bg-surface-elevated">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-2">
          <p className="font-display text-base font-semibold text-ink">{brand.name}</p>
          <p className="text-sm text-muted">{cta.tariffName}</p>
          <p className="text-lg font-semibold text-brand-700 dark:text-brand-300">
            {formatPrice(cta.coursePrice)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={whatsAppLink(message)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={telegramLink(message)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition hover:border-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/30"
          >
            <Send className="h-4 w-4" />
            Telegram
          </a>
        </div>
      </div>
    </footer>
  )
}
