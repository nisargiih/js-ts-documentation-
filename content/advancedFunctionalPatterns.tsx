import React from 'react';
import type { Page } from '../types';
import { AdvancedFunctionalIcon } from '../components/Icons';

export const advancedFunctionalPatternsPage: Page = {
  id: 'advanced-functional-patterns',
  title: 'Advanced Functional Patterns',
  icon: <AdvancedFunctionalIcon />,
  sections: [
      {
          subtitle: 'Currying',
          content: [
              "Currying is the process of transforming a function that takes multiple arguments into a sequence of functions that each take a single argument.",
              "For example, a function `f(a, b, c)` can be transformed into `f(a)(b)(c)`. This allows you to create specialized functions by 'partially applying' arguments.",
              {
                  language: 'javascript',
                  code: `// A non-curried function
const add = (a, b) => a + b;

// A curried version
const curriedAdd = (a) => (b) => a + b;

// Partial application
const addFive = curriedAdd(5);

console.log(addFive(3)); // 8
console.log(addFive(10)); // 15`
              },
              "Currying is useful for creating reusable and configurable functions."
          ]
      },
      {
          subtitle: 'Function Composition',
          content: [
              "Function composition is the process of combining two or more functions to produce a new function. The output of one function becomes the input of the next.",
              "You can write a simple `compose` utility to chain functions together. The functions are typically applied from right to left.",
              {
                  language: 'javascript',
                  code: `const compose = (f, g) => (x) => f(g(x));

const toUpperCase = (str) => str.toUpperCase();
const exclaim = (str) => \`\${str}!\`;

const shout = compose(exclaim, toUpperCase);

console.log(shout('hello world')); // "HELLO WORLD!"`
              },
              "Composition helps you build a pipeline of data transformation, leading to very readable and declarative code."
          ]
      }
  ]
};
