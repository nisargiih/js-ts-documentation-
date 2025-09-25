import React from 'react';
import type { Page } from '../types';

interface SidebarProps {
  gettingStartedPages: Page[];
  jsPages: Page[];
  tsPages: Page[];
  projectIntegrationPages: Page[];
  patternsPages: Page[];
  jsTsComparisonsPages: Page[];
  contributingPages: Page[];
  activePageId: string;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const NavSection: React.FC<{
    title: string;
    pages: Page[];
    activePageId: string;
    onItemClick: (id: string) => void;
}> = ({ title, pages, activePageId, onItemClick }) => {
    if (pages.length === 0) {
        return null;
    }

    return (
        <div className="mb-4">
            <h2 className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</h2>
            <ul>
                {pages.map(page => (
                    <li key={page.id}>
                        <a
                            href={`#/${page.id}`}
                            onClick={() => onItemClick(page.id)}
                            className={`block w-full px-4 py-2 my-1 rounded-md text-left transition-colors duration-200 ${
                                activePageId === page.id
                                    ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-300 font-semibold'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                            }`}
                        >
                            <span>{page.title}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ 
    gettingStartedPages, 
    jsPages, 
    tsPages,
    projectIntegrationPages, 
    patternsPages,
    jsTsComparisonsPages,
    contributingPages,
    activePageId, 
    isSidebarOpen, 
    setIsSidebarOpen 
}) => {
  
  const handleItemClick = (id: string) => {
    // Navigation is now handled by href. This just closes the sidebar on mobile.
    setIsSidebarOpen(false);
  };

  const hasResults = gettingStartedPages.length > 0 || jsPages.length > 0 || tsPages.length > 0 || projectIntegrationPages.length > 0 || patternsPages.length > 0 || jsTsComparisonsPages.length > 0 || contributingPages.length > 0;

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className={`fixed inset-0 bg-black/30 z-20 md:hidden transition-opacity ${
          isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      ></div>

      <aside 
        className={`fixed top-0 left-0 h-full w-64 flex-shrink-0 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 z-30
                    transform transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-700">
          <a href="#/" onClick={() => window.location.hash = ''} className="text-xl font-bold text-primary-600 dark:text-primary-400">JS/TS Docs</a>
        </div>
        <nav className="py-4 overflow-y-auto h-[calc(100vh-4rem)] custom-scrollbar">
          {hasResults ? (
            <>
                <NavSection title="Getting Started" pages={gettingStartedPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="JavaScript" pages={jsPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="TypeScript" pages={tsPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="Project Integrations" pages={projectIntegrationPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="Patterns & Best Practices" pages={patternsPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="JS vs TS Comparisons" pages={jsTsComparisonsPages} activePageId={activePageId} onItemClick={handleItemClick} />
                <NavSection title="Contributing" pages={contributingPages} activePageId={activePageId} onItemClick={handleItemClick} />
            </>
          ) : (
            <p className="px-4 text-slate-500 dark:text-slate-400">No results found.</p>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
