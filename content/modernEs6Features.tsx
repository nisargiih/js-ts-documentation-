import React from 'react';
import type { Page } from '../types';
import { ModernFeaturesIcon, ModulesIcon, BlueprintIcon } from '../components/Icons';

export const modernEs6FeaturesPage: Page = {
  id: 'modern-es6-features',
  title: 'Modern JS (ES6+)',
  icon: <ModernFeaturesIcon />,
  sections: [
      {
          subtitle: 'Spread & Rest Operators',
          content: [
              "The spread (`...`) and rest (`...`) operators use the same syntax but perform opposite functions.",
              "Spread Operator: Expands an iterable (like an array or object) into individual elements. It's useful for making shallow copies or merging.",
              {
                  language: 'javascript',
                  code: `const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }`
              },
              "Rest Operator: Collects multiple elements and 'condenses' them into a single element. It's often used in function arguments.",
              {
                  language: 'javascript',
                  code: `function sum(...numbers) {
  return numbers.reduce((acc, current) => acc + current, 0);
}

console.log(sum(1, 2, 3, 4)); // 10`
              }
          ]
      },
      {
          subtitle: 'Modules',
          icon: <ModulesIcon />,
          content: [
              "ES6 introduced a native module system, allowing you to split your code into separate files (modules) for better organization and reusability.",
              "You use the `export` keyword to make variables, functions, or classes available to other files, and `import` to use them.",
              "File: `math.js`",
              {
                  language: 'javascript',
                  code: `export const PI = 3.14;
export function add(a, b) {
  return a + b;
}`
              },
              "File: `main.js`",
              {
                  language: 'javascript',
                  code: `import { PI, add } from './math.js';

console.log(add(5, 10)); // 15
console.log(PI); // 3.14`
              },
              "To use ES modules in the browser, you must add `type=\"module\"` to your `<script>` tag."
          ]
      },
      {
          subtitle: 'Classes & Prototypes',
          icon: <BlueprintIcon />,
          content: [
              "Classes in JavaScript are primarily syntactical sugar over JavaScript's existing prototype-based inheritance. The class syntax does not introduce a new object-oriented inheritance model to JavaScript.",
              "It provides a much simpler and clearer syntax to create objects and deal with inheritance.",
              {
                  language: 'javascript',
                  code: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(\`\${this.name} makes a noise.\`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Call the parent constructor
    this.breed = breed;
  }

  speak() {
    console.log(\`\${this.name} barks.\`);
  }
}

const myDog = new Dog("Rex", "German Shepherd");
myDog.speak(); // Rex barks.`
              }
          ]
      },
      {
          subtitle: 'The Prototype Chain in Detail',
          content: [
              "Under the hood, JavaScript's inheritance is prototype-based. Every object has a private property which holds a link to another object called its prototype. That prototype object has a prototype of its own, and so on, until an object is reached with `null` as its prototype. This is the prototype chain.",
              "When you try to access a property of an object, if the property isn't found on the object itself, the JavaScript engine looks at the object's prototype, then the prototype's prototype, and so on, until it either finds the property or reaches the end of the chain.",
              "The `Dog` class example from above creates this chain:",
              "`myDog` -> `Dog.prototype` -> `Animal.prototype` -> `Object.prototype` -> `null`",
              "You can inspect an object's prototype using `Object.getPrototypeOf()`.",
              {
                  language: 'javascript',
                  code: `//... (using the Dog class from before)
const myDog = new Dog("Rex", "German Shepherd");

console.log(Object.getPrototypeOf(myDog) === Dog.prototype); // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype); // true
console.log(myDog.hasOwnProperty('name')); // true (own property)
console.log(myDog.hasOwnProperty('speak')); // false (inherited from Dog.prototype)
console.log('toString' in myDog); // true (inherited from Object.prototype)`
              },
              "Understanding the prototype chain is key to understanding how JavaScript objects work at a fundamental level."
          ]
      }
  ]
};
