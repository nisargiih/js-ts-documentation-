import React from 'react';
import type { Page } from '../types';
import { EventsIcon } from '../components/Icons';

export const eventsPage: Page = {
  id: 'events',
  title: 'Events',
  icon: <EventsIcon />,
  sections: [
      {
          subtitle: 'Event Listeners',
          content: [
              "JavaScript allows you to make web pages interactive by responding to events, which are actions that occur on the page, like a user clicking a button, hovering over an element, or pressing a key.",
              "You use the `addEventListener()` method to attach a function (an 'event handler' or 'listener') to an element. This function will be called whenever the specified event occurs on that element.",
              "The `addEventListener()` method takes two main arguments: the type of the event (e.g., 'click') and the function to run.",
              {
                  language: 'javascript',
                  code: `const button = document.getElementById('myButton');

function handleClick() {
  alert('Button was clicked!');
}

button.addEventListener('click', handleClick);`
              },
              "Common event types include `click`, `mouseover`, `mouseout`, `keydown`, `keyup`, `submit`, `focus`, and `blur`."
          ]
      },
      {
          subtitle: 'The Event Object',
          content: [
              "When an event handler is called, it's automatically passed an `Event` object as its first argument. This object contains useful information about the event.",
              [
                  "`.target`: The element that triggered the event.",
                  "`.preventDefault()`: A method to stop the browser's default behavior for an event (e.g., preventing a form from submitting).",
                  "`.stopPropagation()`: A method to stop the event from 'bubbling' up to parent elements.",
                  "`.key` (for keyboard events): The key that was pressed.",
                  "`.clientX`, `.clientY` (for mouse events): The coordinates of the mouse pointer."
              ],
              {
                  language: 'javascript',
                  code: `const link = document.getElementById('myLink');

link.addEventListener('click', function(event) {
  event.preventDefault(); // Stop the link from navigating
  console.log('Link navigation prevented!');
  console.log('Event was triggered on:', event.target);
});`
              }
          ]
      },
      {
          subtitle: 'Event Propagation: Bubbling & Capturing',
          content: [
            "When an event occurs on an element, it doesn't just happen on that one element. It goes through two phases: capturing and bubbling. This entire process is called event propagation.",
            [
                "Capturing Phase: The event travels from the outermost ancestor (the `window`) down to the event's target. Listeners in this phase are triggered first, but it is less commonly used.",
                "Bubbling Phase: After reaching the target, the event travels back up from the target to the outermost ancestor (`window`). This is the default behavior for most events."
            ],
            "For example, if you click a button inside a `div`, the click event first captures down to the button, and then bubbles up from the button to the `div`, then to the `body`, `html`, and finally the `window`. You can stop this with `event.stopPropagation()`. This bubbling mechanism is what makes event delegation possible."
          ]
      },
      {
          subtitle: 'Event Delegation',
          content: [
              "Instead of adding an event listener to every single child element in a list, you can add a single listener to their parent. This is called event delegation. It takes advantage of event bubbling, allowing a parent element to listen for events that happen on its descendants.",
              "This technique is more performant, uses less memory, and automatically handles elements that are added to the DOM later.",
              "You check `event.target` inside the parent's listener to determine which child element was actually clicked.",
              {
                  language: 'javascript',
                  code: `const itemList = document.getElementById('itemList');

itemList.addEventListener('click', function(event) {
  // Check if the clicked element is an <li> item
  if (event.target && event.target.matches('li.item')) {
    console.log('List item clicked:', event.target.textContent);
  }
});`
              }
          ]
      }
  ]
};