import React from 'react';
import type { Page } from '../types';
import { IteratorIcon } from '../components/Icons';

export const iteratorsAndGeneratorsPage: Page = {
  id: 'iterators-and-generators',
  title: 'Iterators & Generators',
  icon: <IteratorIcon />,
  sections: [
    {
      subtitle: 'The Iterator Protocol',
      content: [
        "An iterator is an object that knows how to access items from a collection one at a time, while keeping track of its current position within that sequence. In JavaScript, an iterator is any object which implements the Iterator protocol by having a `next()` method.",
        "The `next()` method must return an object with two properties:",
        [
          "`value`: The next value in the sequence.",
          "`done`: A boolean which is `true` if the last value in the sequence has already been consumed."
        ],
        "Objects that have a `Symbol.iterator` method are called 'iterables'. Built-in types like `Array`, `String`, `Map`, and `Set` are all iterables. The `for...of` loop works on any iterable object.",
      ]
    },
    {
      subtitle: 'Generators',
      content: [
        "Generator functions are a special kind of function that can be paused and resumed, allowing you to create iterators in a much more simple way. A generator is defined using the `function*` syntax.",
        "When called, a generator function doesn't execute its code. Instead, it returns a special type of iterator, called a Generator object.",
        "The `yield` keyword is used to pause the function execution and return a value. Each time `next()` is called on the generator, the function resumes from where it left off.",
        {
          language: 'javascript',
          code: `function* numberGenerator() {
  console.log('First call');
  yield 1;
  console.log('Second call');
  yield 2;
  console.log('Third call');
  yield 3;
}

const gen = numberGenerator();

console.log(gen.next()); // { value: 1, done: false } -> Logs 'First call'
console.log(gen.next()); // { value: 2, done: false } -> Logs 'Second call'
console.log(gen.next()); // { value: 3, done: false } -> Logs 'Third call'
console.log(gen.next()); // { value: undefined, done: true }`
        },
        "Generators are powerful for controlling asynchronous flows and creating infinite data streams."
      ]
    }
  ]
};
