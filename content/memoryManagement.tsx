import React from 'react';
import type { Page } from '../types';
import { MemoryManagementIcon } from '../components/Icons';

export const memoryManagementPage: Page = {
  id: 'memory-management',
  title: 'Memory Management',
  icon: <MemoryManagementIcon />,
  sections: [
      {
          subtitle: 'The Memory Life Cycle',
          content: [
              "Regardless of the programming language, the memory life cycle is pretty much always the same:",
              [
                  "1. Allocate: The operating system allocates memory that your program can use.",
                  "2. Use: Your program reads and writes to the allocated memory. This is where you create variables, objects, etc.",
                  "3. Release: Release the allocated memory when it is no longer needed, so it becomes free and available again."
              ],
              "In high-level languages like JavaScript, the 'release' step is handled automatically by a process called Garbage Collection."
          ]
      },
      {
          subtitle: 'Garbage Collection',
          content: [
              "Garbage Collection (GC) is the process of automatically finding and freeing up memory that is no longer being used by the program. The key challenge is determining when memory is 'no longer needed'.",
              "JavaScript engines mostly use an algorithm called 'Mark-and-Sweep'. The algorithm works like this:",
              [
                  "It assumes a set of 'root' objects that are always reachable (like the global object).",
                  "It periodically traverses the entire object graph, starting from the roots, and marks every object it can reach as 'in use'.",
                  "Finally, it 'sweeps' through memory and collects all unmarked objects, freeing that memory. Any object that is not reachable from a root is considered garbage."
              ]
          ]
      },
      {
          subtitle: 'Common Memory Leaks',
          content: [
              "A memory leak occurs when a program consumes memory but is unable to release it back to the operating system. In JavaScript, the most common cause is unwanted references.",
              [
                  "Accidental Global Variables: If you forget `let` or `const`, a variable might be created on the global object and never be collected.",
                  "Detached DOM Elements: If you remove an element from the DOM but still hold a reference to it in your JavaScript, the element cannot be garbage collected.",
                  "Forgotten Timers or Callbacks: If a `setInterval` is not cleared, its callback and all the variables it has access to (via closure) will never be collected.",
                  "Closures: A closure can hold onto a variable in its parent scope. If that closure is long-lived, the variable will also be kept in memory, which can be unexpected."
              ],
              {
                  language: 'javascript',
                  code: `// Example of a leak from a forgotten event listener
const largeData = new Array(1000000).join('x');
const myElement = document.getElementById('my-button');

// The listener holds a reference to largeData via its closure
myElement.addEventListener('click', function() {
  // do something with largeData
});

// If myElement is removed from the DOM, but we never call
// removeEventListener, the listener and largeData may not be collected.
// myElement.remove();`
              }
          ]
      }
  ]
};
