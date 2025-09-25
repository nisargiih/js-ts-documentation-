import React from 'react';
import type { Page } from '../types';

const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);


interface PageNavigationProps {
  prevPage?: Page;
  nextPage?: Page;
}

const PageNavigation: React.FC<PageNavigationProps> = ({ prevPage, nextPage }) => {
  return (
    <nav className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-4">
      <div>
        {prevPage && (
          <a
            href={`#/${prevPage.id}`}
            className="w-full flex items-center gap-4 p-4 rounded-lg text-left text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <ArrowLeftIcon className="w-5 h-5 flex-shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-500">Previous</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{prevPage.title}</span>
            </div>
          </a>
        )}
      </div>
      <div className="col-start-2 text-right">
        {nextPage && (
          <a
            href={`#/${nextPage.id}`}
            className="w-full flex items-center justify-end gap-4 p-4 rounded-lg text-right text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-500">Next</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{nextPage.title}</span>
            </div>
            <ArrowRightIcon className="w-5 h-5 flex-shrink-0" />
          </a>
        )}
      </div>
    </nav>
  );
};

export default PageNavigation;