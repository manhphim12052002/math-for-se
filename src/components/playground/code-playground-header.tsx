// Dark rounded panel header for code playgrounds.
// JetBrains Mono label chip, language tag, design-system dark aesthetic.

import { type PresetName, getPreset } from './code-playground-presets'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  template: PresetName
  className?: string
}

export function CodePlaygroundHeader({ title, template, className }: Props) {
  const preset = getPreset(template)
  return (
    <div
      className={cn(
        'flex items-center justify-between px-4 py-2.5',
        // Dark panel even in light mode — matches prose pre blocks
        'bg-[#1C1930] border-b border-[#2E2A47]',
        className
      )}
    >
      <span className="text-sm font-medium text-[#F2F0FA]">{title}</span>
      <span
        className="text-xs px-2 py-0.5 rounded-pill font-mono
                   bg-[#252041] text-[#A7A2C4] border border-[#2E2A47]"
      >
        {preset.label}
      </span>
    </div>
  )
}
