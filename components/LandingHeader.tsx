import React, { useState, useEffect } from 'react';
import type { LandingPageId } from '../App';
import { GitHubIcon } from './Icons';

interface LandingHeaderProps {
    activePage: LandingPageId;
    setActivePage: (page: LandingPageId) => void;
}

const MenuIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);
  
const CloseIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const NavLink: React.FC<{
    isActive: boolean;
    onClick: () => void;
    children: React.ReactNode;
}> = ({ isActive, onClick, children }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
        isActive 
        ? 'text-primary-400' 
        : 'text-slate-300 hover:text-white'
    }`}>
        {children}
    </button>
);

const LandingHeader: React.FC<LandingHeaderProps> = ({ activePage, setActivePage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    
    const navItems = (
        <>
            <NavLink isActive={activePage === 'home'} onClick={() => { setActivePage('home'); setIsMenuOpen(false); }}>Home</NavLink>
            <NavLink isActive={activePage === 'about'} onClick={() => { setActivePage('about'); setIsMenuOpen(false); }}>About</NavLink>
            <a href="https://github.com/example/js-ts-docs" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2">
                <GitHubIcon className="w-5 h-5" />
                GitHub
            </a>
            <a href="https://example-blog.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                Blog
            </a>
        </>
    );

    return (
        <header className={`sticky top-0 left-0 right-0 z-30 py-4 px-4 sm:px-6 transition-all duration-300 ${isScrolled ? 'bg-slate-900/70 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold text-white">JS/TS Docs</h1>
                <nav className="hidden md:flex items-center">
                    {navItems}
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-300 hover:text-white">
                        {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                 <div className="md:hidden mt-4 bg-slate-800/50 backdrop-blur rounded-lg">
                    <nav className="flex flex-col items-center py-2">
                        {navItems}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default LandingHeader;