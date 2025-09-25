import React from 'react';
import type { Page } from '../types';
import { RobotSetupIcon } from '../components/Icons';

export const setupAndToolingPage: Page = {
  id: 'setup-and-tooling',
  title: 'Setup & Tooling',
  icon: <RobotSetupIcon />,
  sections: [
    {
      subtitle: 'Development Environment',
      content: [
        "To get started, you'll need a few essential tools. A good development setup will significantly improve your productivity and coding experience.",
        [
          "A modern web browser: Google Chrome or Firefox are recommended for their excellent developer tools.",
          "A code editor: Visual Studio Code (VS Code) is a popular choice, with a vast ecosystem of extensions for JavaScript and TypeScript.",
          "Node.js and npm: Node.js is a JavaScript runtime that allows you to run JS outside the browser, and npm is the default package manager for Node.js. You'll need these for most modern development workflows.",
        ]
      ],
    },
    {
      subtitle: 'Setting up a TypeScript Project',
      content: [
        "To start a new TypeScript project, you first need to initialize a Node.js project and then add TypeScript as a dependency.",
        {
          language: 'bash',
          code: `mkdir my-ts-project
cd my-ts-project
npm init -y
npm install typescript --save-dev`
        },
        "Next, create a `tsconfig.json` file. This file specifies the root files and the compiler options required to compile the project. You can generate one with default options using the TypeScript compiler itself.",
        {
          language: 'bash',
          code: `npx tsc --init`
        },
        "This command will create a `tsconfig.json` file with sensible defaults. You can customize this file to fit your project's needs. Now you can create a `.ts` file (e.g., `index.ts`) and write some TypeScript code!",
      ],
    }
  ],
};
