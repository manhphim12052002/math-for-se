import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  className?: string;
}

export function AnimationControls({ isPlaying, onPlay, onPause, onStep, onReset, className }: Props) {
  // Design-system styling: rounded-button pills, soft hover, Lucide icons (no glyphs)
  const btnClass =
    'inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-button border border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div className={cn('flex items-center gap-2 mt-3', className)}>
      {isPlaying ? (
        <button onClick={onPause} className={btnClass} aria-label="Pause">
          <Pause className="h-4 w-4" /> Pause
        </button>
      ) : (
        <button onClick={onPlay} className={btnClass} aria-label="Play">
          <Play className="h-4 w-4" /> Play
        </button>
      )}
      <button onClick={onStep} className={btnClass} disabled={isPlaying} aria-label="Step">
        <SkipForward className="h-4 w-4" /> Step
      </button>
      <button onClick={onReset} className={btnClass} aria-label="Reset">
        <RotateCcw className="h-4 w-4" /> Reset
      </button>
    </div>
  );
}
