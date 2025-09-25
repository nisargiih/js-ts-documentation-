import React, { useState, useEffect, useRef } from 'react';

interface TocItem {
  title: string;
  slug: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ items }) => {
  const [activeSlug, setActiveSlug] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (items.length === 0) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    
    // Set the first item as active by default on initial render.
    setActiveSlug(items[0].slug);

    // This set will keep track of all sections currently intersecting the viewport.
    const visibleSections = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        // From all visible sections, determine which one is the "active" one.
        // We choose the one that is furthest down the page (last in document order).
        let newActiveSlug = '';
        for (const item of items) {
          if (visibleSections.has(item.slug)) {
            newActiveSlug = item.slug;
          }
        }
        
        if (newActiveSlug) {
          setActiveSlug(newActiveSlug);
        }
      },
      {
        // A section is considered "visible" if its top is within the top 60% of the viewport.
        rootMargin: '0px 0px -40% 0px',
        threshold: 0,
      }
    );
    observerRef.current = observer;

    const sections = items.map(({ slug }) => document.getElementById(slug));

    sections.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [items]);

  if (items.length <= 1) {
    return null;
  }

  return (
    <nav className="sticky top-24">
      <h4 className="font-semibold text-sm uppercase text-slate-800 dark:text-slate-200 mb-3 tracking-wider">On this page</h4>
      <ul className="space-y-2 border-l border-slate-200 dark:border-slate-700">
        {items.map((item) => {
          const isActive = item.slug === activeSlug;
          return (
            <li key={item.slug}>
              <a
                href={`#${item.slug}`}
                className={`
                  block text-sm pl-4 -ml-px border-l-2 transition-colors duration-200
                  ${
                    isActive
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400 font-semibold'
                      : 'border-transparent hover:border-slate-400 dark:hover:border-slate-500 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }
                `}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default TableOfContents;