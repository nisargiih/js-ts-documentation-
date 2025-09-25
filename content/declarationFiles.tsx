import React from 'react';
import type { Page } from '../types';
import { DeclarationFilesIcon } from '../components/Icons';

export const declarationFilesPage: Page = {
  id: 'declaration-files',
  title: 'Declaration Files (.d.ts)',
  icon: <DeclarationFilesIcon />,
  sections: [
    {
      subtitle: 'What are Declaration Files?',
      content: [
        "A declaration file (a file with a `.d.ts` extension) is used to provide type information for JavaScript code that was not written in TypeScript. Its purpose is to describe the shape of an existing JavaScript library or module to the TypeScript compiler.",
        "These files contain only type annotations and no implementations. They are how TypeScript can provide type checking, autocompletion, and other tooling benefits for plain JavaScript code.",
        "Many popular libraries have their declaration files automatically published to npm in the `@types/` scope. For example, to get types for Lodash, you would run `npm install @types/lodash`. This amazing resource is powered by the community project **DefinitelyTyped**.",
      ]
    },
    {
      subtitle: 'Authoring Global Declarations',
      content: [
        "If you are working in a project where a script sets a global variable, you can tell TypeScript about it by using a declaration file. You use the `declare` keyword to inform TypeScript that a certain variable, function, or class exists, without providing its implementation.",
        "For example, if a script on your page defines `const myGlobalApp = { ... }`, you could create a `globals.d.ts` file:",
        {
          language: 'typescript',
          code: `// file: globals.d.ts

// Declare the shape of the global variable
declare const myGlobalApp: {
  name: string;
  version: string;
  launch: () => void;
};

// Declare a global function
declare function logMessage(message: string): void;`
        },
        "This file doesn't need to be imported anywhere. As long as it's included in your TypeScript project (via `tsconfig.json`), the compiler will pick it up and you'll get type safety for these global values."
      ]
    },
    {
      subtitle: 'Ambient Module Declarations',
      content: [
        "Sometimes you'll use a JavaScript library that doesn't have a `@types` package. To avoid `Could not find a declaration file for module '...'` errors, you can create your own basic declaration file.",
        "This is called an 'ambient module' declaration. You create a `.d.ts` file and use the `declare module 'module-name'` syntax to define the types for the module's exports.",
        "Imagine you're using a small library called `string-util` that is not typed.",
        {
          language: 'javascript',
          code: `// The library code (string-util.js)
// module.exports = {
//   capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
//   reverse: (str) => str.split('').reverse().join(''),
// };`
        },
        "You could create a `string-util.d.ts` file to type it:",
        {
          language: 'typescript',
          code: `// file: string-util.d.ts

declare module 'string-util' {
  export function capitalize(str: string): string;
  export function reverse(str: string): string;
}
`
        },
        "Now, when you import from `string-util` in your TypeScript code, you'll have full type safety and autocompletion.",
        {
          language: 'typescript',
          code: `import { capitalize } from 'string-util';

const result = capitalize('hello'); // TypeScript knows this is a string
// const error = capitalize(123); // Error!`
        }
      ]
    }
  ]
};