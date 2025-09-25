import React, { useState, useEffect, useRef } from 'react';
import { BookStackIcon, CompareIcon, WrenchIcon, TypeGuardIcon, BuildToolsIcon, ReactIcon, ChevronRightIcon } from './Icons';

declare var hljs: any;

interface HomePageProps {
  onGetStarted: () => void;
}

const codeSnippets = [
  {
    lang: 'typescript',
    code: `interface User {
  id: number;
  name: string;
}

// Type-safe API calls
async function fetchUser(id: number): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  return res.json();
}`
  },
  {
    lang: 'tsx',
    code: `import React from 'react';

interface Props {
  name: string;
}

const Greeter: React.FC<Props> = ({ name }) => (
  <h1>Hello, {name}!</h1>
);`
  },
  {
    lang: 'javascript',
    code: `// Modern async/await
async function getCharacter() {
  const response = await fetch('https://swapi.dev/api/people/1/');
  const data = await response.json();
  console.log(data.name);
  // Expected output: 'Luke Skywalker'
}`
  }
];

const jsCodeExample = `function createGreeting(user) {
  // If user is null or undefined, 
  // this will throw a runtime error.
  return \`Hello, \${user.name}\`;
}`;

const tsCodeExample = `interface User {
  name: string;
}

function createGreeting(user: User | null): string {
  // TypeScript forces you to handle the null case,
  // preventing a runtime error.
  if (!user) {
    return 'Hello, guest!';
  }
  return \`Hello, \${user.name}\`;
}`;


const HomePage: React.FC<HomePageProps> = ({ onGetStarted }) => {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const animatedCodeRef = useRef<HTMLElement>(null);
  const jsCodeRef = useRef<HTMLElement>(null);
  const tsCodeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSnippetIndex(prev => (prev + 1) % codeSnippets.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (animatedCodeRef.current) {
      hljs.highlightElement(animatedCodeRef.current);
    }
  }, [snippetIndex]);

  useEffect(() => {
    if (jsCodeRef.current && tsCodeRef.current) {
        hljs.highlightElement(jsCodeRef.current);
        hljs.highlightElement(tsCodeRef.current);
    }
  }, []);

  const handleScrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSnippet = codeSnippets[snippetIndex];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="py-20 sm:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-sky-400 opacity-0 animate-fadeInUp"
              style={{ animationDelay: '100ms' }}
            >
              Master JavaScript & TypeScript
            </h1>
            <p
              className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto md:mx-0 mb-8 opacity-0 animate-fadeInUp"
              style={{ animationDelay: '300ms' }}
            >
              Your comprehensive, beautifully designed guide to modern web development. From fundamentals to advanced patterns, all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary-500/50"
              >
                Get Started
              </button>
              <button
                onClick={handleScrollToFeatures}
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-500/50 ring-1 ring-slate-700"
              >
                Learn More
              </button>
            </div>
          </div>
          <div className="opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
            <div className="bg-slate-800/50 rounded-xl p-1 shadow-2xl backdrop-blur-sm ring-1 ring-white/10 relative">
              <div className="absolute top-4 left-4 flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <pre className="p-4 pt-10 rounded-lg text-sm overflow-x-auto custom-scrollbar bg-transparent">
                  <code ref={animatedCodeRef} className={`language-${currentSnippet.lang}`}>
                      {currentSnippet.code}
                  </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-24 scroll-mt-20">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Why Choose These Docs?</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">A professional resource designed for clarity, depth, and modern best practices.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={<BookStackIcon/>} title="In-Depth Guides" description="Comprehensive coverage from basic syntax to advanced topics like the event loop and memory management." />
            <FeatureCard icon={<CompareIcon/>} title="Side-by-Side Examples" description="Clearly understand the benefits of TypeScript with practical, direct comparisons to JavaScript." />
            <FeatureCard icon={<BuildToolsIcon/>} title="Modern Tooling" description="Learn to set up a professional workflow with ESLint, Prettier, and the TS compiler." />
            <FeatureCard icon={<TypeGuardIcon/>} title="Type-Safe Patterns" description="Master advanced patterns like dependency injection, generics, and utility types for robust code." />
            <FeatureCard icon={<ReactIcon/>} title="Framework Integrations" description="Apply your knowledge with guides for React, Next.js, and Node.js." />
            <FeatureCard icon={<WrenchIcon/>} title="Practical & Up-to-Date" description="Content is focused on current best practices and real-world application development." />
        </div>
      </section>

      {/* JS vs TS Section */}
      <section className="py-20 sm:py-24">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">See the Difference</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">TypeScript catches errors at build time, not in production. See how it prevents a common runtime error.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
            <CodePreview title="JavaScript" code={jsCodeExample} lang="javascript" codeRef={jsCodeRef} hasError />
            <CodePreview title="TypeScript" code={tsCodeExample} lang="typescript" codeRef={tsCodeRef} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white mb-6">Ready to Dive In?</h2>
        <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-primary-500 hover:bg-primary-600 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary-500/50"
        >
            Start Learning Now
        </button>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: JSX.Element; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="bg-slate-800/50 p-6 rounded-xl ring-1 ring-white/10">
        <div className="w-12 h-12 mb-4 text-primary-400">{icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
);

const CodePreview: React.FC<{title: string, code: string, lang: string, codeRef: React.RefObject<HTMLElement>, hasError?: boolean}> = ({ title, code, lang, codeRef, hasError }) => (
    <div className="bg-slate-800/50 rounded-xl shadow-2xl backdrop-blur-sm ring-1 ring-white/10">
        <div className={`px-4 py-2 border-b ${hasError ? 'border-red-500/30' : 'border-green-500/30'} flex justify-between items-center`}>
            <h4 className="font-semibold text-white">{title}</h4>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${hasError ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                {hasError ? 'Runtime Error Risk' : 'Type-Safe'}
            </span>
        </div>
        <pre className="p-4 text-sm overflow-x-auto custom-scrollbar bg-transparent">
            <code ref={codeRef} className={`language-${lang}`}>
                {code}
            </code>
        </pre>
    </div>
);

export default HomePage;