// Maps a Lucide icon name string → the lucide-react component for topic icons.
// Used by sidebar and any other component that renders a per-topic icon.
import { Grid3x3, Sigma, Dices, Lock, Network, Gauge, type LucideProps } from 'lucide-react'

// Supported icon names (matches topic-data.ts icon field values)
export type TopicIconName = 'grid-3x3' | 'sigma' | 'dices' | 'lock' | 'network' | 'gauge'

const ICON_MAP: Record<TopicIconName, React.ComponentType<LucideProps>> = {
  'grid-3x3': Grid3x3,
  sigma: Sigma,
  dices: Dices,
  lock: Lock,
  network: Network,
  gauge: Gauge,
}

interface Props extends Omit<LucideProps, 'color'> {
  name: string
  color?: string
}

/**
 * Renders a lucide-react icon by name.
 * Falls back to Network if the name is not recognised.
 */
export function TopicIcon({ name, color, size = 16, className, ...rest }: Props) {
  const Icon = ICON_MAP[name as TopicIconName] ?? Network
  return <Icon size={size} color={color} className={className} strokeWidth={1.75} {...rest} />
}
