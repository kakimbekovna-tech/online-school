interface SummaryTabProps {
  html: string
}

export function SummaryTab({ html }: SummaryTabProps) {
  return (
    <article
      className="lesson-summary space-y-3 text-sm leading-relaxed text-ink [&_blockquote]:border-l-4 [&_blockquote]:border-brand-500 [&_blockquote]:bg-brand-50 [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:text-brand-900 dark:[&_blockquote]:bg-brand-900/25 dark:[&_blockquote]:text-brand-100 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_.cta]:rounded-xl [&_.cta]:border [&_.cta]:border-brand-200 [&_.cta]:bg-brand-50 [&_.cta]:p-4 dark:[&_.cta]:border-brand-800 dark:[&_.cta]:bg-brand-900/30"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
