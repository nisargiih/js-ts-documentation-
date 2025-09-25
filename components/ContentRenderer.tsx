import React from 'react';
import CodeBlock from './CodeBlock';
import PageNavigation from './PageNavigation';
import TableOfContents from './TableOfContents';
import type { Page, Section } from '../types';

interface ContentRendererProps {
  page: Page;
  pages: Page[];
}

const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')       // Replace spaces with -
    .replace(/[^\w\-]+/g, '')   // Remove all non-word chars
    .replace(/\-\-+/g, '-');      // Replace multiple - with single -
};


const ContentItem: React.FC<{ item: string | string[] | { language: string; code: string; } }> = ({ item }) => {
  if (typeof item === 'string') {
    return <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">{item}</p>;
  }

  if (Array.isArray(item)) {
    return (
      <ul className="list-disc list-inside space-y-2 mb-4 pl-4 text-slate-600 dark:text-slate-400">
        {item.map((listItem, index) => <li key={index}>{listItem}</li>)}
      </ul>
    );
  }

  if (typeof item === 'object' && 'code' in item) {
    return <CodeBlock language={item.language} code={item.code} />;
  }

  return null;
};

const ContentSection: React.FC<{ section: Section }> = ({ section }) => (
  <section id={slugify(section.subtitle)} className="mb-12 scroll-mt-24">
    <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 pb-2 border-b-2 border-primary-200 dark:border-primary-800">
      {section.icon}
      {section.subtitle}
    </h3>
    {section.content.map((item, index) => <ContentItem key={index} item={item} />)}
  </section>
);

const ContentRenderer: React.FC<ContentRendererProps> = ({ page, pages }) => {
  const currentIndex = pages.findIndex(p => p.id === page.id);
  const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : undefined;
  const nextPage = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : undefined;

  const tocItems = page.sections.map(section => ({
    title: section.subtitle,
    slug: slugify(section.subtitle),
  }));

  return (
    <div className="max-w-7xl w-full mx-auto xl:grid xl:grid-cols-[1fr_16rem] xl:gap-16">
      <article className="max-w-4xl mx-auto xl:mx-0">
        <header className="mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{page.title}</h2>
        </header>
        <div>
          {page.sections.map((section, index) => (
            <ContentSection key={index} section={section} />
          ))}
        </div>
        <PageNavigation
          prevPage={prevPage}
          nextPage={nextPage}
        />
      </article>

      <aside className="hidden xl:block">
        <TableOfContents items={tocItems} />
      </aside>
    </div>
  );
};

export default ContentRenderer;