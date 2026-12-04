import type { Timecode } from '../../types/lesson'
import { TimecodesList } from '../TimecodesList'

interface DescriptionTabProps {
  description: string
  timecodes: Timecode[]
  activeTimecodeId: string | null
  lessonId: string
  onTimecodeSelect: (item: Timecode) => void
  onCopied?: (message: string) => void
}

export function DescriptionTab({
  description,
  timecodes,
  activeTimecodeId,
  lessonId,
  onTimecodeSelect,
  onCopied,
}: DescriptionTabProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-display text-base font-semibold text-ink">Описание урока</h3>
        <p className="text-sm leading-relaxed text-muted whitespace-pre-line">{description}</p>
      </div>

      <TimecodesList
        items={timecodes}
        activeId={activeTimecodeId}
        lessonId={lessonId}
        onSelect={onTimecodeSelect}
        onCopied={onCopied}
      />
    </div>
  )
}
