import React from 'react';
import type { Page } from '../types';
import { MigrateJsTsIcon } from '../components/Icons';

export const migratingJsToTsPage: Page = {
  id: 'migrating-js-to-ts',
  title: 'Migrating JS → TS',
  icon: <MigrateJsTsIcon />,
  sections: [
    {
      subtitle: 'Why and How to Migrate',
      content: [
        "Migrating an existing JavaScript codebase to TypeScript can seem daunting, but it doesn't have to be an all-or-nothing process. TypeScript is designed for gradual adoption, allowing you to introduce it file-by-file while your application continues to work.",
        "The benefits are significant: improved code quality, better developer tooling (autocompletion, refactoring), and fewer bugs in production. The key is an incremental approach.",
      ]
    },
    {
      subtitle: 'Step 1: Project Setup',
      content: [
        "First, add TypeScript to your project.",
        {
          language: 'bash',
          code: `npm install typescript @types/node @types/react @types/jest --save-dev
# Install types for any major libraries you use, e.g., react, node`
        },
        "Next, create a `tsconfig.json` file. The `tsc --init` command is a good starting point. For a migration, two compiler options are essential:",
        {
          language: 'json',
          code: `{
  "compilerOptions": {
    // ... your other options
    "allowJs": true,
    "checkJs": false // Optional: set to true to start seeing errors in .js files
  }
}`
        },
        [
          "`allowJs: true`: This allows TypeScript to compile JavaScript files. It means you can have a mix of `.js` and `.ts` files in your project, which is crucial for a gradual migration.",
          "`checkJs: false` (or `true`): This tells the compiler whether to report errors in `.js` files. You can start with `false` to avoid being overwhelmed, and later turn it on to find potential issues in your existing JS code.",
        ]
      ]
    },
    {
      subtitle: 'Step 2: The Migration Process',
      content: [
        "With the setup complete, you can begin migrating files.",
        [
          "**Rename Files**: Pick a `.js` or `.jsx` file and rename it to `.ts` or `.tsx`. A good place to start is with smaller, less critical files to get a feel for the process.",
          "**Fix Initial Errors**: After renaming, TypeScript will immediately start type-checking the file. You'll likely see new errors. Don't be discouraged! Many of these will be about implicit `any` types. Your goal is to resolve these errors by adding the correct type annotations.",
          "**Gradually Add Types**: You don't have to perfectly type everything at once. Start by typing function parameters and return values. Use interfaces and type aliases for complex objects. If you're stuck on a complex type from a third-party library, you might need to use `any` as a temporary escape hatch.",
          "**Repeat**: Continue this process, file by file, at a pace that makes sense for your team. Prioritize migrating the most critical or bug-prone parts of your application first.",
        ]
      ]
    },
    {
      subtitle: 'Strategies for Success',
      content: [
        "For a large codebase, having a clear strategy is key.",
        [
            "**Start with New Code**: Enforce that all *new* features are written in TypeScript from the start. This stops the JavaScript part of the codebase from growing.",
            "**Focus on Data Structures**: Migrating files that define core data structures (like `User`, `Product`, etc.) early on provides significant benefits, as these types will be used throughout the application.",
            "**Use `@ts-ignore` Sparingly**: If you encounter a complex type error that is blocking you, you can use a `// @ts-ignore` comment on the line above to tell TypeScript to ignore it. This should be a last resort and should be treated as technical debt to be addressed later.",
            "**Integrate with CI**: Add a `tsc --noEmit` script to your CI pipeline. This will type-check your project on every commit, ensuring that no new type errors are introduced.",
        ]
      ]
    }
  ]
};