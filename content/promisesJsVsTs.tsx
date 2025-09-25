import React from 'react';
import type { Page } from '../types';
import { PromisesCompareIcon } from '../components/Icons';

export const promisesJsVsTsPage: Page = {
  id: 'promises-js-vs-ts',
  title: 'Promises: JS vs. TS',
  icon: <PromisesCompareIcon />,
  sections: [
    {
      subtitle: 'The Core Difference: Knowing the Outcome',
      content: [
        "Promises are fundamental to asynchronous programming in both JavaScript and TypeScript. However, TypeScript adds a crucial layer of safety by allowing you to specify the type of the value a promise will resolve to. This prevents a common class of runtime errors.",
      ]
    },
    {
      subtitle: 'Promise in JavaScript',
      content: [
        "In JavaScript, when you fetch data and parse it as JSON, the resulting data object is implicitly of type `any`. You can try to access any property on it, and you won't get any errors until you run the code. If the property doesn't exist or you've made a typo, it will result in `undefined` and potentially cause a bug later in your application.",
        {
          language: 'javascript',
          code: `function fetchUser() {
  return fetch('https://api.example.com/user/1')
    .then(response => response.json())
    .then(data => {
      // 'data' is implicitly 'any'.
      // What if we make a typo? 'name' -> 'nmae'
      console.log(data.nmae.toUpperCase()); // No error here!
      // This will fail silently at runtime, logging an error like:
      // "TypeError: Cannot read properties of undefined (reading 'toUpperCase')"
    })
    .catch(error => console.error(error));
}`
        }
      ]
    },
    {
      subtitle: 'Typed Promise in TypeScript',
      content: [
        "In TypeScript, we can declare the shape of the expected data with an `interface`. Then, we can type the promise to indicate that it will resolve with a value of that shape using `Promise<User>`. Now, TypeScript can check our code for errors *before* we run it.",
        {
          language: 'typescript',
          code: `interface User {
  id: number;
  name: string;
  email: string;
}

function fetchUser(): Promise<User> {
  return fetch('https://api.example.com/user/1')
    .then(response => response.json())
    .then(data => {
      // 'data' is now of type 'User'.
      // The same typo now causes a compile-time error!
      // console.log(data.nmae.toUpperCase());
      // ^^^ ERROR: Property 'nmae' does not exist on type 'User'. Did you mean 'name'?
      
      // The correct code works and is type-safe.
      console.log(data.name.toUpperCase());
      return data;
    })
    .catch(error => {
      console.error(error);
      throw error;
    });
}`
        },
        "This simple addition of a type annotation to the Promise turns a potential runtime bug into a compile-time error that your editor can show you immediately, making your asynchronous code significantly more robust."
      ]
    }
  ]
};