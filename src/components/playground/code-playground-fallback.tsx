import { cn } from '@/lib/utils';

interface Props {
  code: string;
  title?: string;
  language?: string;
  className?: string;
}

export function CodePlaygroundFallback({
  code,
  title,
  language = 'javascript',
  className,
}: Props) {
  return (
    <div className={cn('my-8 rounded-lg border border-border overflow-hidden', className)}>
      {title && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-muted border-b border-border">
          <span className="text-sm font-medium text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground italic">
            (interactive playground unavailable)
          </span>
        </div>
      )}
      <pre className="p-4 bg-card overflow-x-auto m-0">
        <code className={`text-sm font-mono language-${language} text-foreground`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
