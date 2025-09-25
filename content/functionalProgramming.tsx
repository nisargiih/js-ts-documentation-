import React from 'react';
import type { Page } from '../types';
import { FunctionalProgrammingIcon } from '../components/Icons';

export const functionalProgrammingPage: Page = {
  id: 'functional-programming',
  title: 'Functional Programming',
  icon: <FunctionalProgrammingIcon />,
  sections: [
      {
          subtitle: 'Core Concepts',
          content: [
              "Functional Programming (FP) is a programming paradigm where you build software by composing pure functions, avoiding shared state, mutable data, and side-effects.",
              "Key principles include:",
              [
                  "Pure Functions: A pure function's return value is solely determined by its input arguments, without any observable side effects (like modifying a global variable or writing to the console).",
                  "Immutability: Data is never changed after it's created. If you need to change something, you create a new copy with the changes.",
                  "First-Class Functions: Functions are treated like any other variable. They can be passed as arguments to other functions, returned from functions, and assigned to variables.",
                  "Composition: Building complex functions by combining smaller, simpler functions."
              ]
          ]
      },
      {
          subtitle: 'Pure Functions & Immutability',
          content: [
              "Pure functions are predictable. Given the same input, they will always return the same output. This makes them easy to test and reason about.",
              "Immutability prevents hard-to-track bugs. Instead of modifying an original array or object, you create a new one.",
              {
                  language: 'javascript',
                  code: `// Impure function (modifies external state)
let counter = 0;
function increment() {
  counter++;
}

// Pure function
const add = (a, b) => a + b;

// Mutating an array (not immutable)
const numbers = [1, 2, 3];
numbers.push(4); 

// Creating a new array (immutable approach)
const moreNumbers = [...numbers, 5];`
              }
          ]
      },
      {
          subtitle: 'Higher-Order Functions',
          content: [
              "A higher-order function is a function that either takes one or more functions as arguments, or returns a function as its result.",
              "JavaScript's `Array` methods like `map`, `filter`, and `reduce` are classic examples of higher-order functions.",
              [
                  "`map()`: Creates a new array by applying a function to every element of the original array.",
                  "`filter()`: Creates a new array with all elements that pass the test implemented by the provided function.",
                  "`reduce()`: Executes a reducer function on each element of the array, resulting in a single output value."
              ],
              {
                  language: 'javascript',
                  code: `const numbers = [1, 2, 3, 4, 5];

// Map: double each number
const doubled = numbers.map(n => n * 2); // [2, 4, 6, 8, 10]

// Filter: keep only even numbers
const evens = numbers.filter(n => n % 2 === 0); // [2, 4]

// Reduce: sum all numbers
const sum = numbers.reduce((accumulator, current) => accumulator + current, 0); // 15`
              }
          ]
      }
  ]
};
