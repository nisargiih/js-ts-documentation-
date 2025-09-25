import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContentRenderer from './components/ContentRenderer';
import { ThemeProvider } from './contexts/ThemeContext';
import { GETTING_STARTED_PAGES, JS_PAGES, TS_PAGES, PROJECT_INTEGRATION_PAGES, PATTERNS_PAGES, JS_TS_COMPARISONS_PAGES, ALL_PAGES } from './constants';
import type { Page } from './types';
import Spinner from './components/Spinner';
import HomePage from './components/HomePage';
import Footer from './components/Footer';
import LandingLayout from './components/LandingLayout';
import AboutUsPage from './components/AboutUsPage';

declare var Fuse: any;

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
    return { name: 'Getting Started', pages: GETTING_STARTED_PAGES };
  }, [activePageId]);
  
  const fuse = useMemo(() => {
    const options = {
      keys: ['title'],
      threshold: 0.4,
    };
    // Prevent circular structure error by only passing serializable data to Fuse.js
    const searchablePages = ALL_PAGES.map(p => ({ id: p.id, title: p.title }));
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
      };
    }
    // Fuse returns items with shape { id: string, title: string }
    const resultIds = new Set(fuse.search(searchQuery).map((result: { item: { id: string } }) => result.item.id));
    
    const results = ALL_PAGES.filter(page => resultIds.has(page.id));
    
    return {
        gettingStarted: results.filter(page => GETTING_STARTED_PAGES.some(p => p.id === page.id)),
        javascript: results.filter(page => JS_PAGES.some(p => p.id === page.id)),
        typescript: results.filter(page => TS_PAGES.some(p => p.id === page.id)),
        projectIntegrations: results.filter(page => PROJECT_INTEGRATION_PAGES.some(p => p.id === page.id)),
        patterns: results.filter(page => PATTERNS_PAGES.some(p => p.id === page.id)),
        jsTsComparisons: results.filter(page => JS_TS_COMPARISONS_PAGES.some(p => p.id === page.id)),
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