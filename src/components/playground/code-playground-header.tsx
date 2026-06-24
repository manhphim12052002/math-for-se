import { type PresetName, getPreset } from './code-playground-presets';
import { cn } from '@/lib/utils';

interface Props {
  title: string;
  template: PresetName;
  className?: string;
}

export function CodePlaygroundHeader({ title, template, className }: Props) {
  const preset = getPreset(template);
  return (
    <div
      className={cn(
        'flex items-center justify-between px-4 py-2.5 bg-muted border-b border-border',
        className
      )}
    >
      <span className="text-sm font-medium text-foreground">{title}</span>
      <span className="text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground font-mono">
        {preset.label}
      </span>
    </div>
  );
}
