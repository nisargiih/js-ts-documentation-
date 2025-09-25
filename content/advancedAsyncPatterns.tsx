import React from 'react';
import type { Page } from '../types';
import { AsyncPatternsIcon } from '../components/Icons';

export const advancedAsyncPatternsPage: Page = {
  id: 'advanced-async-patterns',
  title: 'Advanced Async Patterns',
  icon: <AsyncPatternsIcon />,
  sections: [
    {
      subtitle: 'Async Iterators',
      content: [
        "Just as generators make iterators easier to write, async generators make async iterators easier. An async iterator is like a regular iterator, except its `next()` method returns a promise that resolves to the `{ value, done }` pair.",
        "This is useful for representing streams of data that arrive asynchronously, like chunks from a file read or a network request.",
        "You can consume an async iterable using the `for await...of` loop.",
        {
          language: 'javascript',
          code: `const asyncIterable = {
  [Symbol.asyncIterator]() {
    let i = 0;
    return {
      next() {
        if (i > 2) {
          return Promise.resolve({ done: true });
        }
        return new Promise(resolve => setTimeout(() => {
          resolve({ value: i++, done: false });
        }, 100));
      }
    };
  }
};

(async () => {
  for await (const num of asyncIterable) {
    console.log(num); // Logs 0, then 1, then 2
  }
})();`
        }
      ]
    },
    {
      subtitle: 'Top-Level Await',
      content: [
        "Previously, the `await` keyword could only be used inside an `async` function. Modern JavaScript (in ES modules) allows you to use `await` at the top level of a module.",
        "This is incredibly useful for scenarios like fetching configuration data, initializing a database connection, or dynamically loading dependencies before the rest of the module executes.",
        {
          language: 'javascript',
          code: `// config.js
const response = await fetch('https://api.example.com/config');
export const config = await response.json();

// main.js
import { config } from './config.js';
console.log('Using config:', config);`
        },
        "This simplifies initialization logic and ensures that modules that depend on async setup don't start running until their dependencies are ready."
      ]
    }
  ]
};
