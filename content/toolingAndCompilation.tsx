import React from 'react';
import type { Page } from '../types';
import { BuildToolsIcon } from '../components/Icons';

export const toolingAndCompilationPage: Page = {
  id: 'tooling-and-compilation',
  title: 'Tooling & Compilation',
  icon: <BuildToolsIcon />,
  sections: [
    {
      subtitle: 'The Broader Ecosystem',
      content: [
        "Beyond the compiler (`tsc`), a robust TypeScript workflow involves several other tools that help maintain code quality, consistency, and debuggability. This page covers the most essential parts of the modern TypeScript tooling ecosystem.",
      ]
    },
    {
      subtitle: 'Linting with ESLint',
      content: [
        "A linter is a tool that analyzes source code to flag programming errors, bugs, stylistic errors, and suspicious constructs. For TypeScript, the standard is ESLint with the `typescript-eslint` plugin.",
        "It helps enforce coding standards and catch common errors that the TypeScript compiler might not. For example, you can enforce rules about naming conventions or prevent the use of `any`.",
        "A basic setup involves installing these packages:",
        {
          language: 'bash',
          code: `npm install eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin --save-dev`
        },
        "And creating an `.eslintrc.js` configuration file:",
        {
          language: 'javascript',
          code: `module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: [
    '@typescript-eslint',
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
};`
        }
      ]
    },
    {
      subtitle: 'Formatting with Prettier',
      content: [
        "An opinionated code formatter like Prettier automatically formats your code to ensure a consistent style across your entire codebase. This eliminates all arguments about style on your team (e.g., tabs vs. spaces) and makes the code easier to read.",
        "Prettier integrates seamlessly with ESLint. By using `eslint-plugin-prettier` and `eslint-config-prettier`, you can make Prettier rules part of your ESLint workflow. When you run `eslint --fix`, it will both fix linting issues and format the code.",
      ]
    },
    {
      subtitle: 'Build Pipelines: tsc vs. Babel',
      content: [
        "There are two main tools for compiling TypeScript to JavaScript:",
        [
          "`tsc` (The TypeScript Compiler): The official compiler. It can both type-check your code and transpile it to a specific JavaScript version.",
          "Babel: A very popular JavaScript compiler that can also be configured to handle TypeScript. When using Babel, it *only strips out the type annotations* and converts modern JS features; it **does not** perform any type-checking.",
        ],
        "A very common and robust setup is to use both:",
        [
          "**Babel** is used for the actual transpilation from `.ts` to `.js` because it's often faster and has a richer ecosystem of plugins for other code transformations.",
          "**`tsc`** is used *only for type-checking* by running it with the `--noEmit` flag (`tsc --noEmit`). This is often done as a separate step in a CI/CD pipeline or a pre-commit hook to ensure type safety without slowing down the development server.",
        ],
      ]
    },
    {
      subtitle: 'Source Maps & Declaration Files',
      content: [
        "When you compile your TypeScript code, you are running a different, generated JavaScript file in the browser or Node.js. This can make debugging difficult. Source maps solve this problem.",
        "`sourceMap: true`: When this option is enabled in `tsconfig.json`, the compiler generates `.js.map` files alongside the `.js` files. These map files tell the browser's developer tools how to map the compiled code back to the original TypeScript source, allowing you to debug your `.ts` files directly.",
        "If you are building a library, you should also generate declaration files.",
        "`declaration: true`: This option generates a corresponding `.d.ts` file for every source file. These files contain the type information for your library, allowing other TypeScript developers to use your library with full type safety and autocompletion."
      ]
    }
  ]
};