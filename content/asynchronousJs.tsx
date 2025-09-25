import React from 'react';
import type { Page } from '../types';
import { AsyncClockIcon } from '../components/Icons';

export const asynchronousJsPage: Page = {
    id: 'asynchronous-js',
    title: 'Asynchronous JS',
    icon: <AsyncClockIcon />,
    sections: [
        {
            subtitle: 'Callbacks',
            content: [
                "Asynchronous operations are tasks that don't block the main thread, like fetching data from a server. The oldest way to handle them is with callback functions—a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.",
                "Heavy use of nested callbacks can lead to 'Callback Hell', which is difficult to read and maintain.",
                {
                    language: 'javascript',
                    code: `function fetchData(callback) {
  setTimeout(() => {
    callback('Data received');
  }, 1000);
}

fetchData((data) => {
  console.log(data);
});`
                }
            ]
        },
        {
            subtitle: 'Promises',
            content: [
                "A `Promise` is an object representing the eventual completion (or failure) of an asynchronous operation. It allows you to associate handlers with an asynchronous action's eventual success value or failure reason.",
                "This lets asynchronous methods return values like synchronous methods: instead of immediately returning the final value, the asynchronous method returns a promise to supply the value at some point in the future.",
                "A Promise is in one of these states:",
                [
                  "pending: initial state, neither fulfilled nor rejected.",
                  "fulfilled: meaning that the operation completed successfully.",
                  "rejected: meaning that the operation failed."
                ],
                {
                    language: 'javascript',
                    code: `const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("Data fetched successfully!");
    } else {
      reject("Error fetching data.");
    }
  }, 1000);
});

myPromise
  .then((result) => console.log(result)) // Handles success
  .catch((error) => console.error(error)); // Handles failure`
                }
            ]
        },
        {
            subtitle: 'Async/Await',
            content: [
                "`async/await` is modern syntax built on top of Promises, making asynchronous code look and behave more like synchronous code. This makes it much easier to write and read.",
                "The `async` keyword is used to declare an async function, which returns a `Promise`. The `await` keyword pauses the function execution and waits for a `Promise` to resolve.",
                {
                    language: 'javascript',
                    code: `async function fetchData() {
  const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data from async/await!"), 1000);
  });

  try {
    const data = await myPromise; // Pauses here until the promise settles
    console.log(data);
  } catch (error) {
    console.error("Could not fetch data:", error);
  }
}

fetchData();`
                }
            ]
        },
        {
          subtitle: 'Error Handling & Combinators',
          content: [
            "Properly handling errors in async code is crucial. With Promises, you use the `.catch()` method. With `async/await`, you use the standard `try...catch` block, which is often preferred for its similarity to synchronous error handling.",
            "Promise combinators help manage multiple promises at once:",
            [
              "`Promise.all()`: Takes an iterable of promises and returns a single Promise that resolves when all of the promises have resolved. It rejects if any of the promises reject.",
              "`Promise.race()`: Returns a promise that fulfills or rejects as soon as one of the promises in the iterable fulfills or rejects.",
              "`Promise.allSettled()`: Returns a promise that resolves after all of the given promises have either fulfilled or rejected, with an array of objects that each describes the outcome of each promise.",
              "`Promise.any()`: Takes an iterable of Promise objects and, as soon as one of the promises in the iterable fulfills, returns a single promise that resolves with the value from that promise."
            ],
            {
              language: 'javascript',
              code: `const p1 = Promise.resolve(3);
const p2 = 42;
const p3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

Promise.all([p1, p2, p3]).then((values) => {
  console.log(values); // [3, 42, "foo"]
});`
            }
          ]
        }
    ]
};
