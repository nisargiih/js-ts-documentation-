import React from 'react';
import type { Page } from '../types';
import { VariableBoxesIcon, DataTypesIcon, CoercionIcon } from '../components/Icons';

export const variablesPage: Page = {
  id: 'variables',
  title: 'Variables & Data Types',
  icon: <VariableBoxesIcon />,
  sections: [
      {
          subtitle: 'Declaring Variables',
          content: [
              "In JavaScript, you can declare variables using `var`, `let`, and `const`. Each has different scoping rules and behaviors.",
              "`var`: The oldest way to declare variables. It is function-scoped and can be re-declared and updated. It's generally recommended to avoid `var` in modern JavaScript.",
              "`let`: Introduced in ES6, `let` is block-scoped. It can be updated but not re-declared within the same scope.",
              "`const`: Also block-scoped, `const` is for variables that will not be reassigned. It must be initialized at the time of declaration. Note that for objects and arrays, the contents can still be modified.",
              {
                  language: 'javascript',
                  code: `var name = "Alice"; // Function-scoped
let age = 30; // Block-scoped
const PI = 3.14159; // Block-scoped, cannot be reassigned

age = 31; // OK
// PI = 3.14; // Error: Assignment to constant variable.

const person = { name: "Bob" };
person.name = "Charlie"; // OK, modifying property of a const object`
              }
          ]
      },
      {
          subtitle: 'Data Types',
          icon: <DataTypesIcon />,
          content: [
              "JavaScript has several primitive and complex data types.",
              [
                  "String: A sequence of characters. e.g., 'hello world'.",
                  "Number: Both integer and floating-point numbers. e.g., 42, 3.14.",
                  "Boolean: Represents true or false.",
                  "Null: Represents the intentional absence of any object value.",
                  "Undefined: A variable that has been declared but not assigned a value.",
                  "Symbol: A unique and immutable primitive value, often used as an object property key.",
                  "BigInt: For integers of arbitrary precision.",
                  "Object: A collection of key-value pairs. This is a complex type and includes arrays, functions, and more."
              ]
          ]
      },
      {
          subtitle: 'Type Coercion',
          icon: <CoercionIcon />,
          content: [
              "JavaScript is a loosely typed language, which means it often automatically converts types behind the scenes. This is called type coercion. It can be a source of bugs if not understood properly.",
              {
                  language: 'javascript',
                  code: `console.log(10 + '5'); // "105" (Number is coerced to a String)
console.log(10 - '5'); // 5 (String is coerced to a Number)
console.log('5' == 5);   // true (Loose equality uses coercion)
console.log('5' === 5);  // false (Strict equality does not use coercion)`
              },
              "It's best practice to use the strict equality operator (`===`) to avoid unexpected type coercion during comparisons."
          ]
      }
  ]
};
