import { Check } from 'lucide-react'
import { useEffect } from 'react'
import { cn } from '../lib/utils'

interface ToastProps {
  message: string | null
  onClose: () => void
  durationMs?: number
}

export function Toast({ message, onClose, durationMs = 2200 }: ToastProps) {
  useEffect(() => {
    if (!message) return
    const id = window.setTimeout(onClose, durationMs)
    return () => window.clearTimeout(id)
  }, [message, durationMs, onClose])

  return (
    <div
      className={cn(
        'pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition',
        message ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
      )}
      role="status"
      aria-live="polite"
    >
      {message && (
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg dark:bg-white dark:text-slate-900">
          <Check className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          {message}
        </div>
      )}
    </div>
  )
}
