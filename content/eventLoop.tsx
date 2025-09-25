import React from 'react';
import type { Page } from '../types';
import { EventLoopIcon } from '../components/Icons';

export const eventLoopPage: Page = {
  id: 'event-loop',
  title: 'Event Loop & Tasks',
  icon: <EventLoopIcon />,
  sections: [
    {
      subtitle: 'The Core Concept',
      content: [
        "JavaScript is a single-threaded language, meaning it can only execute one piece of code at a time. However, it can handle asynchronous operations (like timers, network requests, or user events) without getting blocked. This is achieved through the Event Loop model.",
        "The environment (like a browser or Node.js) provides web APIs that handle these operations outside of the JS thread. When an operation is complete, it places a callback function in a queue.",
        "The model consists of several key parts:",
        [
          "Call Stack: Where JavaScript keeps track of function calls. When a function is called, it's pushed onto the stack. When it returns, it's popped off.",
          "Web APIs: The browser provides APIs like `setTimeout`, `DOM events`, and `fetch`. These are not part of the JavaScript engine itself.",
          "Task Queue (or Callback Queue): When an async operation completes (e.g., a timer expires), its callback function is placed in the Task Queue.",
          "Event Loop: Its one job is to monitor the Call Stack and the Task Queue. If the Call Stack is empty, it takes the first event from the queue and pushes it onto the Call Stack, which effectively runs it."
        ]
      ]
    },
    {
      subtitle: 'Visualizing the Flow',
      content: [
        "Consider this code:",
        {
          language: 'javascript',
          code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout callback');
}, 0);

console.log('End');

// Output:
// Start
// End
// Timeout callback`
        },
        "Here's what happens:",
        [
          "1. `console.log('Start')` is pushed to the Call Stack, runs, and is popped off.",
          "2. `setTimeout` is pushed to the stack. It's a Web API, so the browser starts a 0ms timer. The `setTimeout` call itself finishes and is popped off the stack.",
          "3. `console.log('End')` is pushed to the stack, runs, and is popped off.",
          "4. The Call Stack is now empty. Almost immediately, the 0ms timer finishes, and the browser places the callback `() => console.log('...')` into the Task Queue.",
          "5. The Event Loop sees the Call Stack is empty and there's a task in the queue. It moves the callback from the queue to the stack.",
          "6. The callback runs, `console.log('Timeout callback')` is executed, and then the callback is popped off the stack."
        ]
      ]},
      {
        subtitle: 'Microtasks vs. Macrotasks',
        content: [
          "The Task Queue is actually more complex. There are two main queues: the Macrotask Queue (often just called the Task Queue) and the Microtask Queue.",
          [
            "Macrotasks: Include `setTimeout`, `setInterval`, I/O, UI rendering.",
            "Microtasks: Include `Promise.then/catch/finally`, `queueMicrotask()`.",
          ],
          "The Event Loop gives priority to the Microtask Queue. After each macrotask is completed, the Event Loop will process *all* tasks currently in the Microtask Queue before moving on to the next macrotask. This is important for understanding the execution order of promises and timeouts.",
          {
            language: 'javascript',
            code: `console.log('Script start');

setTimeout(() => {
  console.log('setTimeout'); // Macrotask
}, 0);

Promise.resolve().then(() => {
  console.log('Promise resolved'); // Microtask
});

console.log('Script end');

// Output:
// Script start
// Script end
// Promise resolved
// setTimeout`
          }
        ]
      }
  ]
};
