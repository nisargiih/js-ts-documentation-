import React from 'react';
import type { Page } from '../types';
import { JsVsTsIcon } from '../components/Icons';

export const jsVsTsPage: Page = {
  id: 'js-vs-ts',
  title: 'JavaScript vs. TypeScript',
  icon: <JsVsTsIcon />,
  sections: [
    {
      subtitle: 'Key Differences',
      content: [
        "The primary difference between JavaScript and TypeScript is static typing. TypeScript is a 'typed superset' of JavaScript, meaning any valid JavaScript code is also valid TypeScript code, but TypeScript adds a layer of type-checking on top.",
        [
          "Typing: JavaScript is dynamically typed, while TypeScript is statically typed. This means in TS, you can declare the type of a variable, and the compiler will check for type errors during development.",
          "Compiler: TypeScript code needs to be compiled into JavaScript before it can be run in a browser. This compilation step is where type checking happens.",
          "Tooling & IDE Support: Static typing allows for much better autocompletion, refactoring, and error detection in code editors.",
        ]
      ],
    },
    {
      subtitle: 'Code Example',
      content: [
        "Here’s a simple function in both JavaScript and TypeScript to illustrate the difference.",
        "In JavaScript, you might write a function like this. Notice that there are no type annotations.",
        {
          language: 'javascript',
          code: `function greet(person, date) {
  console.log(\`Hello \${person}, today is \${date.toDateString()}!\`);
}

greet("Brendan", new Date());`
        },
        "In TypeScript, you add type annotations to the parameters. This helps prevent errors, like passing a string where a Date object is expected.",
        {
          language: 'typescript',
          code: `function greet(person: string, date: Date) {
  console.log(\`Hello \${person}, today is \${date.toDateString()}!\`);
}

greet("Brendan", new Date());`
        },
        "If you tried to call the TypeScript function with incorrect types, like `greet(\"Brendan\", \"2023-10-27\")`, the TypeScript compiler would show an error before you even run the code.",
      ]
    }
  ],
};
