import React from 'react';
import { SignpostIcon, CodeBracketIcon, TypeGuardIcon, BuildToolsIcon, BlueprintIcon, CompareIcon } from './Icons';

interface FeatureSectionProps {
    icon: JSX.Element;
    title: string;
    description: string;
    topics: string[];
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ icon, title, description, topics }) => (
    <div className="flex flex-col text-left bg-slate-100/5 dark:bg-slate-800/20 p-6 rounded-xl ring-1 ring-white/10 h-full">
        <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 text-primary-400 flex-shrink-0">{icon}</div>
            <div>
                <h3 className="text-xl font-bold text-white">{title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
            </div>
        </div>
        <ul className="space-y-2 mt-auto">
            {topics.map((topic, index) => (
                <li key={index} className="flex items-center gap-2 text-slate-300 text-sm">
                    <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span>{topic}</span>
                </li>
            ))}
        </ul>
    </div>
);


const FeaturesPage: React.FC = () => {
    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">What You'll Learn</h1>
                <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                    A comprehensive overview of the topics covered in this documentation, from foundational concepts to advanced, real-world patterns.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FeatureSection 
                    icon={<SignpostIcon />}
                    title="Getting Started"
                    description="Lay the foundation for your learning journey. Set up your environment and understand the core differences between JavaScript and TypeScript."
                    topics={['Introduction & Roadmap', 'Setup & Tooling', 'JS vs. TS Overview']}
                />
                <FeatureSection 
                    icon={<CodeBracketIcon />}
                    title="JavaScript Deep Dive"
                    description="Master the language of the web, from fundamental syntax and asynchronous patterns to advanced memory management and functional programming."
                    topics={['Variables & Data Types', 'Functions & Scope', 'Modern ES6+', 'Asynchronous JS & Event Loop', 'DOM Manipulation', 'Design Patterns']}
                />
                 <FeatureSection 
                    icon={<TypeGuardIcon />}
                    title="TypeScript Fundamentals"
                    description="Learn how to write safer, more robust code with TypeScript's powerful type system. Explore interfaces, generics, and more."
                    topics={['Type Annotations', 'Interfaces & Type Aliases', 'Generics & Enums', 'Utility Types', 'Type Guards & Narrowing']}
                />
                <FeatureSection 
                    icon={<BuildToolsIcon />}
                    title="Project Integrations"
                    description="Apply your TypeScript knowledge to real-world projects. Learn how to integrate TS with popular frameworks like Node.js, Express, and React."
                    topics={['Migrating from JS', 'TS with Node.js & Express', 'TS with React & Next.js', 'Type-Safe API Calls']}
                />
                <FeatureSection 
                    icon={<BlueprintIcon />}
                    title="Patterns & Best Practices"
                    description="Go beyond the syntax. Learn professional design patterns and best practices for writing clean, maintainable, and scalable TypeScript code."
                    topics={['Design Patterns in TS', 'Dependency Injection', 'Mixins & Decorators', 'Real-World Strong Typing']}
                />
                <FeatureSection 
                    icon={<CompareIcon />}
                    title="JS vs TS Comparisons"
                    description="See direct, side-by-side comparisons of common coding scenarios to truly understand the practical benefits of TypeScript."
                    topics={['Promises', 'API Requests', 'Class Inheritance', 'Real-World Snippets']}
                />
            </div>
        </div>
    );
};

export default FeaturesPage;
