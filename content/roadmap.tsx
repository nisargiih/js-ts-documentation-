import React from 'react';
import type { Page } from '../types';
import { SignpostIcon } from '../components/Icons';

export const roadmapPage: Page = {
  id: 'roadmap',
  title: 'Roadmap',
  icon: <SignpostIcon />,
  sections: [
    {
      subtitle: 'Learning Path',
      content: [
        "We've structured this documentation to serve as a roadmap for your learning journey. While you can jump to any topic that interests you, we recommend following the order for a comprehensive learning experience.",
        [
          "Setup & Tooling: Get your development environment ready.",
          "JavaScript Fundamentals: The building blocks of the language.",
          "JavaScript Intermediate: Dive deeper into functions, objects, and asynchronous operations.",
          "JavaScript Advanced: Explore complex patterns, memory management, and modern features.",
          "TypeScript Introduction: Understand the 'why' and 'how' of TypeScript.",
          "TypeScript Core Concepts: Learn about types, interfaces, and classes in TS.",
          "TypeScript Advanced: Master generics, decorators, and other powerful features.",
        ]
      ],
    },
  ],
};
