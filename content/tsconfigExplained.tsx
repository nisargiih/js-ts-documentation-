import React from 'react';
import type { Page } from '../types';
import { TsConfigIcon } from '../components/Icons';

export const tsconfigExplainedPage: Page = {
  id: 'tsconfig-explained',
  title: 'tsconfig.json Explained',
  icon: <TsConfigIcon />,
  sections: [
    {
      subtitle: 'The Heart of a TypeScript Project',
      content: [
        "The `tsconfig.json` file is the most important configuration file in any TypeScript project. It specifies the root files and the compiler options required to compile the project. The presence of a `tsconfig.json` file in a directory indicates that the directory is the root of a TypeScript project.",
        "You can generate a default `tsconfig.json` file by running `npx tsc --init` in your project's root directory. This creates a file with many options and helpful comments explaining what they do.",
      ]
    },
    {
      subtitle: 'Core Compiler Options',
      content: [
        "These are some of the most fundamental options you will configure.",
        [
          "`target`: Specifies the ECMAScript target version for the output JavaScript code (e.g., 'ES5', 'ES2016', 'ESNext'). This determines which JS features are transpiled and which are left as is. Choosing 'ES6' is a common modern default.",
          "`module`: Specifies the module code generation strategy (e.g., 'CommonJS', 'ES6', 'ES2020'). 'ESNext' is a good choice for modern projects that use features like top-level await.",
          "`outDir`: The output directory for the compiled JavaScript files. It's common to set this to './dist' or './build'.",
          "`rootDir`: Specifies the root directory of your source `.ts` files. Often set to './src'.",
          "`strict`: This is a meta-option that enables a wide range of strict type-checking options. It is highly recommended to set `strict: true` for all new projects to catch the maximum number of potential errors.",
        ],
        {
          language: 'json',
          code: `{
  "compilerOptions": {
    "target": "ES2016",
    "module": "CommonJS",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true // Important for compatibility with CommonJS modules
  }
}`
        }
      ]
    },
    {
      subtitle: 'Strict Family Options',
      content: [
        "When `strict: true` is enabled, it turns on several other flags that enforce stricter type checking. The most important ones are:",
        [
            "`noImplicitAny`: Raises an error on expressions and declarations with an implied `any` type. You must be explicit if you want `any`.",
            "`strictNullChecks`: When true, `null` and `undefined` have their own distinct types and you'll get an error if you try to use them where a concrete value is expected.",
            "`strictFunctionTypes`: Ensures function parameters are checked more correctly.",
            "`noUnusedLocals` & `noUnusedParameters`: Report errors for variables or parameters that are declared but never used, helping to keep code clean.",
        ],
        "Enabling these options from the start of a project is one of the biggest benefits of using TypeScript."
      ]
    },
    {
      subtitle: 'File Inclusion & Exclusion',
      content: [
        "You can control which files TypeScript includes in the compilation process.",
        [
          "`files`: An explicit list of file paths to be included. This is not commonly used for large projects.",
          "`include`: An array of glob patterns specifying which files to include. For example, `[\"src/**/*\"]` includes all files in the `src` directory.",
          "`exclude`: An array of glob patterns specifying which files to exclude from compilation. It's common to exclude `node_modules`, build outputs, and test files, e.g., `[\"node_modules\", \"**/*.spec.ts\"]`.",
        ],
        "If no `include` or `files` property is present, the compiler defaults to including all TypeScript (`.ts`, `.tsx`, `.d.ts`) files in the project directory and its subdirectories, except for those specified in `exclude`."
      ]
    }
  ]
};