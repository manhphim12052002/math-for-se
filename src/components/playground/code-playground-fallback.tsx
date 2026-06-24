// Static code fallback shown when the Sandpack playground cannot load.
// Dark rounded panel aesthetic matching prose pre blocks + design-system.

import { Copy, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  code: string
  title?: string
  language?: string
  className?: string
}

export function CodePlaygroundFallback({
  code,
  title,
  language = 'javascript',
  className,
}: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard API unavailable — silent fail
    }
  }

  return (
    <div className={cn('my-8 rounded-card overflow-hidden border border-[#2E2A47]', className)}>
      {/* Header bar — dark panel */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1C1930] border-b border-[#2E2A47]">
        <div className="flex items-center gap-2">
          {title && (
            <span className="text-sm font-medium text-[#F2F0FA]">{title}</span>
          )}
          <span className="flex items-center gap-1 text-xs text-[#A7A2C4] italic">
            <AlertCircle size={11} strokeWidth={1.75} aria-hidden="true" />
            playground unavailable
          </span>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          aria-label="Copy code"
          className="flex items-center gap-1 text-xs text-[#A7A2C4] hover:text-[#F2F0FA]
                     transition-colors px-2 py-1 rounded"
        >
          <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Code block */}
      <pre className="p-4 bg-[#13111F] overflow-x-auto m-0">
        <code className={`text-sm font-mono language-${language} text-[#F2F0FA]`}>
          {code}
        </code>
      </pre>
    </div>
  )
}
