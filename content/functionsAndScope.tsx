import React from 'react';
import type { Page } from '../types';
import { FunctionsIcon, ScopeIcon } from '../components/Icons';

export const functionsAndScopePage: Page = {
  id: 'functions-and-scope',
  title: 'Functions & Scope',
  icon: <FunctionsIcon />,
  sections: [
      {
          subtitle: 'Defining Functions',
          content: [
              "Functions are fundamental building blocks in JavaScript. They are blocks of code designed to perform a particular task.",
              "There are several ways to define a function:",
              "Function Declaration:",
              {
                  language: 'javascript',
                  code: `function add(a, b) {
  return a + b;
}`
              },
              "Function Expression:",
              {
                  language: 'javascript',
                  code: `const subtract = function(a, b) {
  return a - b;
};`
              },
              "Arrow Function (ES6):",
              {
                  language: 'javascript',
                  code: `const multiply = (a, b) => a * b;`
              },
              "Arrow functions are more concise and have a different behavior regarding the `this` keyword, which we'll cover in the scope section."
          ]
      },
      {
          subtitle: 'Scope',
          icon: <ScopeIcon />,
          content: [
              "Scope determines the accessibility of variables. JavaScript has three types of scope: Global, Function, and Block.",
              "Global Scope: Variables declared outside any function are in the global scope and can be accessed from anywhere.",
              "Function Scope: Variables declared with `var` inside a function are only accessible within that function.",
              "Block Scope: Variables declared with `let` and `const` inside a block (e.g., in an `if` statement or `for` loop) are only accessible within that block.",
              {
                  language: 'javascript',
                  code: `const globalVar = "I am global";

function myFunction() {
  var functionVar = "I am in a function";
  
  if (true) {
    let blockVar = "I am in a block";
    console.log(blockVar); // "I am in a block"
    console.log(functionVar); // "I am in a function"
    console.log(globalVar); // "I am global"
  }
  
  // console.log(blockVar); // Error: blockVar is not defined
}

myFunction();`
              }
          ]
      },
      {
          subtitle: 'The `this` Keyword',
          content: [
              "The `this` keyword refers to the object it belongs to. Its value depends on how a function is called.",
              [
                  "In a method: `this` refers to the owner object.",
                  "Alone: `this` refers to the global object (`window` in a browser).",
                  "In a regular function: `this` also refers to the global object (in non-strict mode).",
                  "In an arrow function: `this` retains the `this` value of the enclosing lexical context. It doesn't have its own `this`.",
                  "In an event: `this` refers to the element that received the event."
              ],
              {
                  language: 'javascript',
                  code: `const person = {
  firstName: "John",
  lastName: "Doe",
  fullName: function() {
    return this.firstName + " " + this.lastName; // 'this' refers to the person object
  },
  greet: () => {
    // 'this' here would refer to the global object, not the person object
    // Be careful with arrow functions for object methods.
    console.log("Hello, my name is " + this.firstName); 
  }
};

console.log(person.fullName()); // "John Doe"`
              }
          ]
      }
  ]
};
