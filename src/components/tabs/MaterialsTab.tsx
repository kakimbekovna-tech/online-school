import { Download, ExternalLink, FileText, LayoutTemplate, ListChecks, PenTool } from 'lucide-react'
import type { Material } from '../../types/lesson'

interface MaterialsTabProps {
  materials: Material[]
}

const TYPE_META = {
  pdf: { label: 'PDF', Icon: FileText },
  notion: { label: 'Notion', Icon: LayoutTemplate },
  figma: { label: 'Figma', Icon: PenTool },
  checklist: { label: 'Чек-лист', Icon: ListChecks },
  other: { label: 'Файл', Icon: FileText },
} as const

export function MaterialsTab({ materials }: MaterialsTabProps) {
  if (materials.length === 0) {
    return <p className="text-sm text-muted">К уроку пока не прикреплены материалы.</p>
  }

  return (
    <ul className="space-y-3">
      {materials.map((file) => {
        const meta = TYPE_META[file.type]
        const Icon = meta.Icon
        const isExternal = file.type === 'notion' || file.type === 'figma'

        return (
          <li
            key={file.id}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface-elevated p-3 sm:p-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{file.title}</p>
              <p className="mt-0.5 text-xs text-muted">
                {meta.label} · {file.size}
              </p>
            </div>
            <a
              href={file.url}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-medium text-ink transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-brand-900/30"
            >
              {isExternal ? (
                <>
                  Открыть
                  <ExternalLink className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Скачать
                  <Download className="h-3.5 w-3.5" />
                </>
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
