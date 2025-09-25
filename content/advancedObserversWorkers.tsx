import React from 'react';
import type { Page } from '../types';
import { ObserverWorkerIcon } from '../components/Icons';

export const advancedObserversWorkersPage: Page = {
  id: 'advanced-observers-workers',
  title: 'Advanced Observers & Workers',
  icon: <ObserverWorkerIcon />,
  sections: [
      {
          subtitle: 'IntersectionObserver',
          content: [
              "The `IntersectionObserver` API provides a way to asynchronously observe changes in the intersection of a target element with an ancestor element or with a top-level document's viewport.",
              "This is incredibly efficient for implementing features like lazy-loading images (loading them only when they are about to enter the screen) or infinite scrolling. It avoids the performance pitfalls of listening to `scroll` events.",
              {
                  language: 'javascript',
                  code: `const images = document.querySelectorAll('.lazy-load');

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src; // Load the image
      img.classList.remove('lazy-load');
      observer.unobserve(img); // Stop observing once loaded
    }
  });
});

images.forEach(img => {
  observer.observe(img);
});`
              }
          ]
      },
      {
          subtitle: 'MutationObserver',
          content: [
              "`MutationObserver` provides the ability to watch for changes being made to the DOM tree. It's designed as a replacement for the older Mutation Events.",
              "You can watch for additions or removals of nodes, changes to attributes, or changes in the text content of nodes.",
              {
                  language: 'javascript',
                  code: `const targetNode = document.getElementById('some-element');
const config = { attributes: true, childList: true, subtree: true };

const callback = function(mutationsList, observer) {
  for(const mutation of mutationsList) {
    if (mutation.type === 'childList') {
      console.log('A child node has been added or removed.');
    } else if (mutation.type === 'attributes') {
      console.log('The ' + mutation.attributeName + ' attribute was modified.');
    }
  }
};

const observer = new MutationObserver(callback);
observer.observe(targetNode, config);

// Later, you can stop observing
// observer.disconnect();`
              }
          ]
      },
      {
          subtitle: 'Service Workers Basics',
          content: [
              "A Service Worker is a script that your browser runs in the background, separate from a web page, opening the door to features that don't need a web page or user interaction.",
              "Key features include:",
              [
                  "Offline capabilities: They can intercept network requests and serve responses from a cache, allowing your app to work even without an internet connection.",
                  "Push notifications: They can receive push messages from a server and display notifications to the user.",
                  "Background sync: They can defer actions until the user has stable connectivity."
              ],
              "Service workers are a foundational technology for Progressive Web Apps (PWAs)."
          ]
      }
  ]
};
