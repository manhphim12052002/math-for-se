import { useEffect, useState } from 'react';

interface Props {
  color?: string;
}

// Fixed 2px bar at top of page tracking scroll progress through the lesson.
export function ReadingProgressBar({ color = 'hsl(var(--primary))' }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(100);
        return;
      }
      setProgress(Math.min((scrollTop / docHeight) * 100, 100));
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initialise on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 9999,
        background: 'transparent',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${progress}%`,
          background: color,
          transition: 'width 0.1s linear',
        }}
      />
    </div>
  );
}
