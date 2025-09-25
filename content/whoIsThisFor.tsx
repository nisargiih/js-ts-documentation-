import React from 'react';
import type { Page } from '../types';
import { DiverseGroupIcon } from '../components/Icons';

export const whoIsThisForPage: Page = {
  id: 'who-is-this-for',
  title: 'Who is this for?',
  icon: <DiverseGroupIcon />,
  sections: [
    {
      subtitle: 'Beginner Developers',
      content: [
        "If you are new to programming or web development, this guide will walk you through the foundational concepts of JavaScript. The topics are arranged logically, allowing you to build your knowledge step-by-step. Don't be afraid to jump in!",
      ],
    },
    {
      subtitle: 'Mid-level Developers',
      content: [
        "For those who are already comfortable with JavaScript, this documentation can serve as a solid refresher and a deep-dive into topics you may not have fully explored. The TypeScript sections will be particularly useful for leveling up your skills and preparing for larger, more complex projects.",
      ],
    },
    {
      subtitle: 'Experienced Developers',
      content: [
        "Seasoned developers can use this as a quick reference guide. The clear structure and practical examples make it easy to find information on specific topics, from the nuances of asynchronous JavaScript to advanced TypeScript patterns.",
      ],
    },
  ],
};
