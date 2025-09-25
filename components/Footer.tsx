import React from 'react';
import type { LandingPageId } from '../App';
import { GETTING_STARTED_PAGES } from '../constants';
import { guidelinePage } from '../content/guideline';
import { GitHubIcon } from './Icons';

interface FooterProps {
    variant?: 'landing' | 'docs';
    setActivePage?: (page: LandingPageId) => void;
}

const Footer: React.FC<FooterProps> = ({ variant = 'docs', setActivePage }) => {
    if (variant === 'landing') {
        return (
            <footer className="bg-slate-900/70 backdrop-blur-sm text-slate-300 border-t border-slate-700/50">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="col-span-2 md:col-span-1">
                            <h3 className="text-xl font-bold text-white">JS/TS Docs</h3>
                            <p className="mt-4 text-sm text-slate-400">
                                A comprehensive, beautifully designed guide to modern web development.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white tracking-wider uppercase">Navigation</h4>
                            <ul className="mt-4 space-y-2">
                                <li><button onClick={() => setActivePage?.('home')} className="text-sm text-slate-400 hover:text-primary-400 transition-colors">Home</button></li>
                                <li><button onClick={() => setActivePage?.('about')} className="text-sm text-slate-400 hover:text-primary-400 transition-colors">About</button></li>
                                <li><a href={`#/${GETTING_STARTED_PAGES[0].id}`} className="text-sm text-slate-400 hover:text-primary-400 transition-colors">Docs</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white tracking-wider uppercase">Community</h4>
                            <ul className="mt-4 space-y-2">
                                <li><a href={`#/${guidelinePage.id}`} className="text-sm text-slate-400 hover:text-primary-400 transition-colors">Contribution Guide</a></li>
                                <li><a href="https://example-blog.com" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary-400 transition-colors">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white tracking-wider uppercase">Contact</h4>
                            <ul className="mt-4 space-y-2">
                                <li><a href="mailto:contact@example.com" className="text-sm text-slate-400 hover:text-primary-400 transition-colors">Email</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center">
                        <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} JS & TS Documentation. All rights reserved.</p>
                        <div className="flex space-x-4 mt-4 sm:mt-0">
                            <a href="https://github.com/example/js-ts-docs" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <span className="sr-only">GitHub</span>
                                <GitHubIcon className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <footer className="flex-shrink-0 px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-center text-sm text-slate-500 dark:text-slate-400">
            <p>&copy; {new Date().getFullYear()} JS & TS Documentation. All rights reserved.</p>
        </footer>
    );
};

export default Footer;