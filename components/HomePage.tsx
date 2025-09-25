import React from 'react';
import { BookStackIcon, CompareIcon, WrenchIcon } from './Icons';

interface HomePageProps {
  onGetStarted: () => void;
}

const FeatureCard: React.FC<{ icon: JSX.Element; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-6 bg-slate-100/5 dark:bg-slate-800/20 rounded-xl backdrop-blur-sm ring-1 ring-white/10">
    <div className="w-12 h-12 mb-4 text-primary-400">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);

const HomePage: React.FC<HomePageProps> = ({ onGetStarted }) => {
  return (
    <>
      <main className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-sky-400">
          Master JavaScript & TypeScript
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
          Your comprehensive, beautifully designed guide to modern web development. From fundamentals to advanced patterns, all in one place.
        </p>
        <button
          onClick={onGetStarted}
          className="px-8 py-4 bg-primary-500 hover:bg-primary-600 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary-500/50"
        >
          Get Started
        </button>
      </main>

      <section className="mt-24 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                  icon={<BookStackIcon />}
                  title="Comprehensive Guides"
                  description="Step-by-step tutorials covering everything from variables to advanced asynchronous patterns and type manipulation."
              />
              <FeatureCard 
                  icon={<CompareIcon />}
                  title="Side-by-Side Comparisons"
                  description="Understand the practical differences between JavaScript and TypeScript with real-world code snippets."
              />
              <FeatureCard 
                  icon={<WrenchIcon />}
                  title="Modern Tooling & Patterns"
                  description="Learn best practices for project setup, typed state management, design patterns, and API integrations."
              />
          </div>
      </section>
    </>
  );
};

export default HomePage;
