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
  const btnClass =
    'px-3 py-1.5 text-sm rounded-md border border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div className={cn('flex items-center gap-2 mt-3', className)}>
      {isPlaying ? (
        <button onClick={onPause} className={btnClass} aria-label="Pause">
          ⏸ Pause
        </button>
      ) : (
        <button onClick={onPlay} className={btnClass} aria-label="Play">
          ▶ Play
        </button>
      )}
      <button onClick={onStep} className={btnClass} disabled={isPlaying} aria-label="Step">
        ⏭ Step
      </button>
      <button onClick={onReset} className={btnClass} aria-label="Reset">
        ↺ Reset
      </button>
    </div>
  );
}
