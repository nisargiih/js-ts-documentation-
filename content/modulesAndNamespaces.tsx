import React from 'react';
import type { Page } from '../types';
import { TsModulesIcon } from '../components/Icons';

export const modulesAndNamespacesPage: Page = {
  id: 'modules-and-namespaces',
  title: 'Modules & Namespaces',
  icon: <TsModulesIcon />,
  sections: [
    {
      subtitle: 'ES Modules: The Standard',
      content: [
        "Since ES2015 (ES6), JavaScript has had a standard module format. TypeScript shares this same syntax for importing and exporting modules. In modern applications, this is the recommended way to organize your code.",
        "Any file containing a top-level `import` or `export` is considered a module. Variables, functions, and classes declared in a module are not visible outside the module unless they are explicitly exported.",
      ],
    },
    {
      subtitle: 'Exporting from a Module',
      content: [
        "You can export any declaration (variable, function, class, type alias, or interface) by adding the `export` keyword.",
        {
          language: 'typescript',
          code: `// file: math.ts

// Named export
export const PI = 3.14159;

// Named export
export function add(a: number, b: number): number {
  return a + b;
}

// Default export (a module can have only one)
export default class Calculator {
  // ...
}`
        }
      ],
    },
    {
      subtitle: 'Importing into a Module',
      content: [
        "You use the `import` statement to access exported members from another module.",
        {
          language: 'typescript',
          code: `// file: main.ts

// Importing named exports
import { PI, add } from './math';

// Importing a default export (you can name it anything)
import MyCalculator from './math';

// Importing everything into a single namespace object
import * as MathUtils from './math';

console.log(add(2, 3)); // 5
console.log(PI); // 3.14159

const calc = new MyCalculator();
console.log(MathUtils.add(5, 5));`
        }
      ]
    },
    {
      subtitle: 'Namespaces (The Old Way)',
      content: [
        "Before ES modules became the standard, TypeScript had its own module format called `namespace`. Namespaces are a way to group related code and avoid polluting the global scope. You might still see them in older codebases or declaration files.",
        {
          language: 'typescript',
          code: `namespace Validation {
  export interface StringValidator {
    isAcceptable(s: string): boolean;
  }

  const lettersRegexp = /^[A-Za-z]+$/;

  export class LettersOnlyValidator implements StringValidator {
    isAcceptable(s: string) {
      return lettersRegexp.test(s);
    }
  }
}

// To use it:
let validator = new Validation.LettersOnlyValidator();
console.log(validator.isAcceptable("HelloWorld")); // true`
        },
        "**When to use Namespaces today?** For most new projects, you should use ES modules. They align with the JavaScript standard and encourage a file-based module system. Namespaces can still be useful in a few specific scenarios, such as organizing types within a large global declaration file (`.d.ts`). For application code, prefer modules."
      ]
    }
  ]
};