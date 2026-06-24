import { cn } from '@/lib/utils';

interface Props {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
  className?: string;
}

export function ParameterSlider({ label, min, max, step = 0.1, value, onChange, className }: Props) {
  return (
    <div className={cn('flex items-center gap-3 my-2', className)}>
      <label className="text-sm text-muted-foreground w-24 flex-shrink-0">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-primary"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <span className="text-sm font-mono w-16 text-right text-muted-foreground">
        {Number.isInteger(value) ? value : value.toFixed(2)}
      </span>
    </div>
  );
}
