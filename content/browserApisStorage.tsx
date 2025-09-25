import React from 'react';
import type { Page } from '../types';
import { ApiStorageIcon } from '../components/Icons';

export const browserApisStoragePage: Page = {
  id: 'browser-apis-storage',
  title: 'Browser APIs & Storage',
  icon: <ApiStorageIcon />,
  sections: [
      {
          subtitle: 'Fetch API',
          content: [
              "The Fetch API provides a modern, promise-based interface for making network requests (e.g., to get data from a server). It's a powerful and flexible replacement for the older `XMLHttpRequest`.",
              "A basic `fetch()` call takes one argument—the path to the resource you want to fetch—and returns a promise that resolves to the `Response` to that request.",
              "The `Response` object doesn't directly contain the JSON or text body. You need to call a method like `.json()` or `.text()` to extract the body, which also returns a promise.",
              {
                  language: 'javascript',
                  code: `fetch('https://api.example.com/data')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json(); // Parses the JSON body
  })
  .then(data => {
    console.log('Data received:', data);
  })
  .catch(error => {
    console.error('There was a problem with the fetch operation:', error);
  });`
              },
              "For POST requests or to send headers, you can pass a second argument to `fetch`: an `options` object."
          ]
      },
      {
          subtitle: 'Aborting Fetch with AbortController',
          content: [
              "Sometimes you need to cancel a `fetch` request, for example, if the user navigates away or makes a new request. The `AbortController` API allows you to do this.",
              "You create an `AbortController` instance, pass its `signal` property in the fetch options, and then call `controller.abort()` when you want to cancel the request.",
              {
                  language: 'javascript',
                  code: `const controller = new AbortController();
const signal = controller.signal;

setTimeout(() => controller.abort(), 5000); // Abort after 5 seconds

fetch('https://api.example.com/data', { signal })
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => {
    if (err.name === 'AbortError') {
      console.log('Fetch aborted!');
    } else {
      console.error('Fetch error:', err);
    }
  });`
              }
          ]
      },
      {
          subtitle: 'Web Storage',
          content: [
              "Web Storage allows you to store key/value pairs locally within the user's browser. There are two main types:",
              [
                  "`localStorage`: Stores data with no expiration date. The data will not be deleted when the browser is closed and will be available in future sessions.",
                  "`sessionStorage`: Stores data for one session only. The data is deleted when the browser tab is closed."
              ],
              "The API is simple: `setItem(key, value)`, `getItem(key)`, `removeItem(key)`, and `clear()`.",
              {
                  language: 'javascript',
                  code: `// Store data
localStorage.setItem('username', 'JohnDoe');
sessionStorage.setItem('theme', 'dark');

// Retrieve data
const username = localStorage.getItem('username');
console.log(username); // "JohnDoe"

// Remove data
localStorage.removeItem('username');`
              },
              "A third, more powerful option is `IndexedDB`, a low-level API for client-side storage of significant amounts of structured data, including files/blobs. It's a transactional database system, great for applications that need to work offline."
          ]
      }
  ]
};
