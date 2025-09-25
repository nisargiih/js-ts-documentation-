import React from 'react';
import type { Page } from '../types';
import { DomTreeIcon } from '../components/Icons';

export const domManipulationPage: Page = {
  id: 'dom-manipulation',
  title: 'DOM Manipulation',
  icon: <DomTreeIcon />,
  sections: [
      {
          subtitle: 'Selecting Elements',
          content: [
              "To interact with the webpage, you first need to select the HTML elements you want to modify. The `document` object provides several methods for this.",
              [
                  "`document.getElementById('id')`: Selects a single element by its unique ID. Very fast.",
                  "`document.getElementsByClassName('class')`: Selects a live `HTMLCollection` of elements that have a specific class.",
                  "`document.getElementsByTagName('tag')`: Selects a live `HTMLCollection` of elements with a given tag name (e.g., 'p', 'div').",
                  "`document.querySelector('selector')`: Selects the *first* element that matches a CSS selector. Incredibly versatile.",
                  "`document.querySelectorAll('selector')`: Selects a static `NodeList` of all elements that match a CSS selector."
              ],
              {
                  language: 'javascript',
                  code: `// Select the element with the ID 'main-title'
const title = document.getElementById('main-title');

// Select all paragraphs
const paragraphs = document.querySelectorAll('p');

// Select the first element with the class 'highlight' inside an article
const highlighted = document.querySelector('article .highlight');`
              }
          ]
      },
      {
          subtitle: 'Modifying Elements',
          content: [
              "Once you have selected an element, you can change its content, attributes, and styling.",
              [
                  "`.innerHTML`: Gets or sets the HTML content within an element.",
                  "`.textContent`: Gets or sets the text content of an element and its descendants. It's often safer and faster than `innerHTML` as it doesn't parse HTML.",
                  "`.style`: Allows you to directly manipulate CSS properties (e.g., `element.style.color = 'blue'`).",
                  "`.classList`: Provides methods like `add()`, `remove()`, `toggle()`, and `contains()` to manage an element's classes.",
                  "`.setAttribute()` & `.getAttribute()`: Methods to work with any HTML attribute."
              ],
              {
                  language: 'javascript',
                  code: `const header = document.querySelector('h1');

header.textContent = 'New Awesome Title!';
header.style.color = 'purple';
header.classList.add('main-header');
header.setAttribute('aria-label', 'Main page title');`
              }
          ]
      },
      {
          subtitle: 'Creating & Removing Elements',
          content: [
              "You can also create new elements from scratch and add them to the DOM, or remove existing ones.",
              [
                  "`document.createElement('tag')`: Creates a new element.",
                  "`.appendChild()`: Adds a node to the end of the list of children of a specified parent node.",
                  "`.insertBefore()`: Inserts a node before a reference node as a child of a specified parent node.",
                  "`.removeChild()`: Removes a child node from the DOM."
              ],
              {
                  language: 'javascript',
                  code: `const container = document.querySelector('.container');

// Create a new paragraph
const newParagraph = document.createElement('p');
newParagraph.textContent = 'This is a dynamically created paragraph.';

// Add it to the container
container.appendChild(newParagraph);

// Remove the first child of the container
if (container.firstChild) {
  container.removeChild(container.firstChild);
}`
              }
          ]
      }
  ]
};
