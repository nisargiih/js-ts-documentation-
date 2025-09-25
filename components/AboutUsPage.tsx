import React from 'react';
import { WrenchIcon, CodeBracketIcon, MailIcon, BookStackIcon, SignpostIcon } from './Icons';

const AboutUsPage: React.FC = () => {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">About This Project</h1>
                <p className="text-lg text-slate-300">
                    A passion project by a solo developer to create high-quality, accessible, and beautiful documentation for modern web technologies.
                </p>
            </div>

            <div className="space-y-8">
                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <WrenchIcon className="w-7 h-7 text-primary-400"/>
                        Our Mission
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        The mission is to demystify JavaScript and TypeScript. A strong foundation in these languages is essential for any web developer. This site was built to be a comprehensive resource that is not only technically accurate but also a pleasure to use, encouraging learning through a clean interface, practical examples, and clear explanations.
                    </p>
                </section>
                
                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <BookStackIcon className="w-7 h-7 text-primary-400"/>
                        Guiding Philosophy
                    </h2>
                    <ul className="space-y-3 text-slate-400 leading-relaxed">
                        <li><strong>Clarity:</strong> We strive to break down complex topics into simple, digestible parts, avoiding jargon where possible and providing clear definitions.</li>
                        <li><strong>Practicality:</strong> The content focuses on real-world examples and modern best practices that you can apply directly to your projects.</li>
                        <li><strong>Aesthetics:</strong> We believe that a beautiful, well-designed user interface enhances the learning experience, making it more engaging and less intimidating.</li>
                    </ul>
                </section>

                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <SignpostIcon className="w-7 h-7 text-primary-400"/>
                        What You'll Learn
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        This documentation is structured to guide you from foundational concepts to advanced, real-world patterns. Key areas include:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300">
                        <li>A deep dive into both JavaScript and TypeScript fundamentals.</li>
                        <li>Advanced topics like asynchronous programming, memory management, and generics.</li>
                        <li>Practical integration guides for React, Node.js, and type-safe APIs.</li>
                        <li>Professional design patterns, best practices, and modern tooling setups.</li>
                        <li>Direct, side-by-side comparisons to highlight the benefits of TypeScript.</li>
                    </ul>
                </section>

                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <CodeBracketIcon className="w-7 h-7 text-primary-400"/>
                        Tech Stack
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        This site itself is a demonstration of the technologies it teaches. It is built with:
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <span className="px-3 py-1 bg-primary-500/10 text-primary-300 text-sm font-medium rounded-full">React</span>
                        <span className="px-3 py-1 bg-sky-500/10 text-sky-300 text-sm font-medium rounded-full">TypeScript</span>
                        <span className="px-3 py-1 bg-teal-500/10 text-teal-300 text-sm font-medium rounded-full">Tailwind CSS</span>
                        <span className="px-3 py-1 bg-slate-500/10 text-slate-300 text-sm font-medium rounded-full">Fuse.js</span>
                    </div>
                </section>
                
                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <CodeBracketIcon className="w-7 h-7 text-primary-400"/>
                        Open Source & Contributions
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        This project is fully open source and built with the community in mind. I believe in the power of collaborative learning and development. If you find a typo, have a suggestion for new content, or want to improve a feature, your contributions are welcome!
                    </p>
                    <a 
                        href="https://github.com/example/js-ts-docs" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        Contribute on GitHub
                    </a>
                </section>

                <section className="text-left bg-slate-100/5 dark:bg-slate-800/20 p-8 rounded-xl ring-1 ring-white/10">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                        <MailIcon className="w-7 h-7 text-primary-400"/>
                        Get in Touch
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        Have a question or suggestion? Feel free to reach out. I'd love to hear from you. You can contact me directly via email:
                    </p>
                    <a href="mailto:contact@example.com" className="mt-4 inline-block text-primary-400 hover:text-primary-300 font-semibold text-lg transition-colors">
                        contact@example.com
                    </a>
                </section>
            </div>
        </div>
    );
};

export default AboutUsPage;