import { type ReactNode, Suspense } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  title?: string;
  height?: number;
  className?: string;
  children: ReactNode;
}

export function VisualizationContainer({ title, height = 400, className, children }: Props) {
  return (
    <div className={cn('not-prose my-8 rounded-lg border border-border bg-card p-4', className)}>
      {title && (
        <h3 className="text-sm font-medium text-muted-foreground mb-3">{title}</h3>
      )}
      <div style={{ height }} className="relative">
        <Suspense fallback={
          <div className="animate-pulse bg-muted rounded h-full w-full" />
        }>
          {children}
        </Suspense>
      </div>
    </div>
  );
}
