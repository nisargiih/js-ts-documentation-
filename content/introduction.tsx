import React from 'react';
import type { Page } from '../types';
import { WinkingBookIcon } from '../components/Icons';

export const introductionPage: Page = {
  id: 'introduction',
  title: 'Introduction',
  icon: <WinkingBookIcon />,
  sections: [
    {
      subtitle: 'Welcome to the Docs',
      content: [
        "This documentation provides a comprehensive guide to both JavaScript (JS) and TypeScript (TS), tailored for developers of all skill levels. Our goal is to create a resource that is not only informative but also aesthetically pleasing and easy to navigate.",
        "Whether you're just starting your journey in web development or you're an experienced developer looking to solidify your understanding of advanced topics, you'll find valuable information here. The content is structured to build from fundamental concepts to more complex ones, ensuring a smooth learning curve.",
      ],
    },
    {
      subtitle: 'Why Both JS & TS?',
      content: [
        "JavaScript is the language of the web, and mastering it is essential for any web developer. TypeScript, a superset of JavaScript, adds static typing, which can dramatically improve code quality, readability, and maintainability, especially in large-scale applications.",
        "By covering both, we aim to provide a complete picture of the modern web development landscape. You'll learn the core principles of JavaScript and then see how TypeScript builds upon them to create more robust and error-free code.",
        [
          "Comprehensive coverage of JavaScript fundamentals.",
          "In-depth exploration of advanced JavaScript concepts.",
          "Clear explanations of TypeScript's features and benefits.",
          "Practical examples to illustrate key differences and use cases.",
          "A beautiful, responsive, and accessible user interface with dark and light modes.",
        ]
      ],
    },
  ],
};
