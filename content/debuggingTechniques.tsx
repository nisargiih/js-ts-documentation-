import React from 'react';
import type { Page } from '../types';
import { DebuggingIcon } from '../components/Icons';

export const debuggingTechniquesPage: Page = {
  id: 'debugging-techniques',
  title: 'Debugging Techniques',
  icon: <DebuggingIcon />,
  sections: [
      {
          subtitle: 'Browser Console & Debugger',
          content: [
              "The browser's developer tools are a programmer's best friend. The Console allows you to log information, inspect variables, and run arbitrary JavaScript code in the context of the page.",
              "The `debugger;` statement is a powerful tool. When you place it in your code, it acts like a breakpoint. If the developer tools are open, the browser will pause execution at that line, allowing you to inspect the call stack, see the values of variables at that moment in time, and step through the code line by line.",
              {
                  language: 'javascript',
                  code: `function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    // Let's inspect the item and total on the second iteration
    if (item.id === 2) {
      debugger; // Execution will pause here if dev tools are open
    }
    total += item.price;
  }
  return total;
}`
              }
          ]
      },
      {
          subtitle: 'Advanced Console Methods',
          content: [
              "The `console` object is more than just `console.log()`. There are several other methods that can make your debugging output much more organized and readable.",
              [
                  "`console.log()`: For general output of logging information.",
                  "`console.warn()`: Outputs a warning message. Browsers usually add a yellow warning icon.",
                  "`console.error()`: Outputs an error message. Browsers usually add a red error icon.",
                  "`console.table(data)`: Displays tabular data as a table. Incredibly useful for arrays of objects.",
                  "`console.group(label)` & `console.groupEnd()`: Groups log messages together, creating a collapsible, indented block in the console.",
                  "`console.time(label)` & `console.timeEnd(label)`: A simple way to time how long an operation takes."
              ],
              {
                  language: 'javascript',
                  code: `const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'user' },
];

console.group('User Processing');
console.log('Starting user processing...');
console.table(users);
console.warn('Admin user found.');
console.groupEnd();`
              }
          ]
      }
  ]
};
