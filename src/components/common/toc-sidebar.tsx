import { useState, useEffect, useRef } from 'react';

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function TocSidebar() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const article = document.querySelector('article');
    if (!article) return;

    const els = Array.from(article.querySelectorAll('h2, h3'));
    const parsed: Heading[] = els.map((el) => ({
      id:
        el.id ||
        el.textContent
          ?.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w-]/g, '') ||
        '',
      text: el.textContent || '',
      level: parseInt(el.tagName[1]),
    }));

    // Ensure IDs are set on heading elements
    els.forEach((el, i) => {
      if (!el.id) el.id = parsed[i].id;
    });

    setHeadings(parsed);

    // Scroll-spy via IntersectionObserver
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '0px 0px -70% 0px' }
    );

    els.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  if (headings.length === 0) return null;

  return (
    <aside className="hidden xl:block w-48 flex-shrink-0">
      <div className="sticky top-8">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          On this page
        </p>
        <nav className="space-y-1">
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              className={`block text-sm leading-5 transition-colors
                ${h.level === 3 ? 'pl-3' : ''}
                ${
                  activeId === h.id
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              {h.text}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
