


import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContentRenderer from './components/ContentRenderer';
import { ThemeProvider } from './contexts/ThemeContext';
import { GETTING_STARTED_PAGES, JS_PAGES, TS_PAGES, PROJECT_INTEGRATION_PAGES, PATTERNS_PAGES, JS_TS_COMPARISONS_PAGES, CONTRIBUTING_PAGES, ALL_PAGES } from './constants';
import type { Page } from './types';
import Spinner from './components/Spinner';
import HomePage from './components/HomePage';
import Footer from './components/Footer';
import LandingLayout from './components/LandingLayout';
import AboutUsPage from './components/AboutUsPage';

declare var Fuse: any;

// A very strict "whitelisting" function to extract searchable text.
// Instead of blacklisting bad types, it only processes known-safe structures,
// which is a more robust way to prevent circular reference errors.
const getSearchableText = (data: any): string => {
  // Base cases for recursion
  if (!data) {
    return '';
  }
  if (typeof data === 'string') {
    return data;
  }
  if (typeof data === 'number' || typeof data === 'boolean') {
    return String(data);
  }

  // Recursive cases for safe container types
  if (Array.isArray(data)) {
    return data.map(getSearchableText).join(' ');
  }
  
  // Whitelist specific object shapes we expect in our content data.
  // This explicitly avoids traversing React elements or other complex objects.
  if (typeof data === 'object') {
    // For CodeBlockContent objects: { language, code }
    if ('code' in data && typeof data.code === 'string') {
      return data.code;
    }
    // For Section objects: { subtitle, content, icon? }
    if ('subtitle' in data && 'content' in data) {
      // We only process subtitle and content, explicitly ignoring the `icon`.
      return getSearchableText(data.subtitle) + ' ' + getSearchableText(data.content);
    }
  }

  // If the data is not a recognized shape, ignore it.
  return '';
};


export type LandingPageId = 'home' | 'about';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'docs'>('landing');
  const [activeLandingPage, setActiveLandingPage] = useState<LandingPageId>('home');
  const [activePageId, setActivePageId] = useState<string>(GETTING_STARTED_PAGES[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Client-side routing with hash
  useEffect(() => {
    const handleHashChange = () => {
      const pageId = window.location.hash.replace(/^#\/?/, '');
      if (pageId && ALL_PAGES.some(p => p.id === pageId)) {
        setView('docs');
        setActivePageId(pageId);
      } else {
        setView('landing');
      }
    };

    handleHashChange(); // Check hash on initial load
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  const activePage = useMemo((): Page => {
    return ALL_PAGES.find(p => p.id === activePageId) || GETTING_STARTED_PAGES[0];
  }, [activePageId]);
  
  const currentSection = useMemo(() => {
    if (GETTING_STARTED_PAGES.some(p => p.id === activePageId)) {
      return { name: 'Getting Started', pages: GETTING_STARTED_PAGES };
    }
    if (JS_PAGES.some(p => p.id === activePageId)) {
        return { name: 'JavaScript', pages: JS_PAGES };
    }
    if (TS_PAGES.some(p => p.id === activePageId)) {
        return { name: 'TypeScript', pages: TS_PAGES };
    }
    if (PROJECT_INTEGRATION_PAGES.some(p => p.id === activePageId)) {
        return { name: 'Project Integrations', pages: PROJECT_INTEGRATION_PAGES };
    }
    if (PATTERNS_PAGES.some(p => p.id === activePageId)) {
        return { name: 'Patterns & Best Practices', pages: PATTERNS_PAGES };
    }
    if (JS_TS_COMPARISONS_PAGES.some(p => p.id === activePageId)) {
        return { name: 'JS vs TS Comparisons', pages: JS_TS_COMPARISONS_PAGES };
    }
    if (CONTRIBUTING_PAGES.some(p => p.id === activePageId)) {
      return { name: 'Contributing', pages: CONTRIBUTING_PAGES };
    }
    return { name: 'Getting Started', pages: GETTING_STARTED_PAGES };
  }, [activePageId]);
  
  const fuse = useMemo(() => {
    const options = {
      keys: [
        { name: 'title', weight: 2 },
        { name: 'content', weight: 1 },
      ],
      threshold: 0.4,
    };
    
    const searchablePages = ALL_PAGES.map(page => {
      if (!page || typeof page.id !== 'string' || typeof page.title !== 'string') {
        return null;
      }

      // Use the robust helper to extract all text content from the page's sections.
      // This includes subtitles and all content items (strings, arrays, code blocks),
      // while safely ignoring any JSX elements (like section icons).
      const content = getSearchableText(page.sections);
      
      return {
        id: page.id,
        title: page.title,
        content: content,
      };
    }).filter((p): p is { id: string; title: string; content: string } => p !== null);
    
    return new Fuse(searchablePages, options);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery) {
      return {
        gettingStarted: GETTING_STARTED_PAGES,
        javascript: JS_PAGES,
        typescript: TS_PAGES,
        projectIntegrations: PROJECT_INTEGRATION_PAGES,
        patterns: PATTERNS_PAGES,
        jsTsComparisons: JS_TS_COMPARISONS_PAGES,
        contributing: CONTRIBUTING_PAGES,
      };
    }
    // Fuse returns items with shape { item: { id: string, title: string, content: string } }
    const resultIds = new Set(fuse.search(searchQuery).map((result: { item: { id: string } }) => result.item.id));
    
    const results = ALL_PAGES.filter(page => resultIds.has(page.id));
    
    return {
        gettingStarted: results.filter(page => GETTING_STARTED_PAGES.some(p => p.id === page.id)),
        javascript: results.filter(page => JS_PAGES.some(p => p.id === page.id)),
        typescript: results.filter(page => TS_PAGES.some(p => p.id === page.id)),
        projectIntegrations: results.filter(page => PROJECT_INTEGRATION_PAGES.some(p => p.id === page.id)),
        patterns: results.filter(page => PATTERNS_PAGES.some(p => p.id === page.id)),
        jsTsComparisons: results.filter(page => JS_TS_COMPARISONS_PAGES.some(p => p.id === page.id)),
        contributing: results.filter(page => CONTRIBUTING_PAGES.some(p => p.id === page.id)),
    };
  }, [searchQuery, fuse]);

  const currentPageList = useMemo(() => {
    return currentSection.pages;
  }, [currentSection]);


  useEffect(() => {
    // This effect simulates fetching content when the page changes.
    if (view === 'docs') {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
        // Scroll to top for new page content
        window.scrollTo(0, 0);
      }, 300); // Simulate 300ms fetch time
      return () => clearTimeout(timer);
    } else {
        setIsLoading(false);
    }
  }, [activePageId, view]);


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) { // md breakpoint
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update document title for SEO and user experience
  useEffect(() => {
    const baseTitle = 'JS & TS Documentation';
    let currentPageTitle = '';

    if (view === 'docs') {
      currentPageTitle = activePage.title;
    } else {
      switch (activeLandingPage) {
        case 'about':
          currentPageTitle = 'About Us';
          break;
        case 'home':
        default:
          currentPageTitle = 'Home';
          break;
      }
    }
    document.title = `${currentPageTitle} | ${baseTitle}`;
  }, [view, activePage, activeLandingPage]);


  // Prevent body from scrolling when sidebar is open on mobile
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    }
  }, [isSidebarOpen]);

  const handleGetStarted = () => {
    window.location.hash = `#/${GETTING_STARTED_PAGES[0].id}`;
  };

  const renderLandingPage = () => {
    switch (activeLandingPage) {
        case 'home':
            return <HomePage onGetStarted={handleGetStarted} />;
        case 'about':
            return <AboutUsPage />;
        default:
            return <HomePage onGetStarted={handleGetStarted} />;
    }
  };
  
  const sectionStartPageId = currentSection.pages[0]?.id;

  return (
    <ThemeProvider>
      {view === 'landing' ? (
        <LandingLayout 
            activePage={activeLandingPage} 
            setActivePage={setActiveLandingPage}
        >
            {renderLandingPage()}
        </LandingLayout>
      ) : (
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
          <Sidebar 
            gettingStartedPages={searchResults.gettingStarted}
            jsPages={searchResults.javascript}
            tsPages={searchResults.typescript}
            projectIntegrationPages={searchResults.projectIntegrations}
            patternsPages={searchResults.patterns}
            jsTsComparisonsPages={searchResults.jsTsComparisons}
            contributingPages={searchResults.contributing}
            activePageId={activePageId} 
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
          <div className="md:pl-64">
            <div className="flex flex-col min-h-screen">
                <Header 
                  sectionName={currentSection.name}
                  pageTitle={activePage.title}
                  sectionStartPageId={sectionStartPageId}
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
                <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 scroll-smooth">
                  {isLoading ? (
                    <div className="w-full h-full flex justify-center items-center">
                      <Spinner />
                    </div>
                  ) : (
                    <ContentRenderer 
                      page={activePage} 
                      pages={currentPageList}
                    />
                  )}
                </main>
                <Footer />
            </div>
          </div>
        </div>
      )}
    </ThemeProvider>
  );
};

export default App;