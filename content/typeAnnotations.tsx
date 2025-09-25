import React from 'react';
import type { Page } from '../types';
import { TypeAnnotationsIcon } from '../components/Icons';

export const typeAnnotationsPage: Page = {
  id: 'type-annotations',
  title: 'Type Annotations',
  icon: <TypeAnnotationsIcon />,
  sections: [
    {
      subtitle: 'What are Type Annotations?',
      content: [
        "Type annotations are a core feature of TypeScript. They allow you to explicitly declare the data type of a variable, function parameter, or function return value. This provides static type checking, which helps catch errors early in the development process.",
        "The syntax is simple: you use a colon `:` followed by the type.",
        {
          language: 'typescript',
          code: `let myName: string = 'Alice';
let myAge: number = 30;
let isStudent: boolean = false;

function greet(name: string): string {
  return \`Hello, \${name}!\`;
}`
        }
      ],
    },
    {
      subtitle: 'Basic & Special Types',
      content: [
        "TypeScript has several built-in types you'll use frequently.",
        [
          "`string`: For textual data. e.g., 'hello'.",
          "`number`: For numeric values, both integers and floats. e.g., 42, 3.14.",
          "`boolean`: For true/false values.",
          "`any`: The 'escape hatch'. It tells TypeScript to opt-out of type checking for a variable. Using `any` defeats the purpose of TypeScript, so it should be avoided whenever possible.",
          "`unknown`: A safer alternative to `any`. You can assign any value to an `unknown` type, but you cannot use it without first performing a type check or assertion.",
          "`never`: Represents a value that will never occur. It's typically used for functions that always throw an error or have an infinite loop.",
        ],
        {
          language: 'typescript',
          code: `let anything: any = 4;
anything = 'now a string'; // No error
anything.toUpperCase(); // No error at compile time, but could fail at runtime

let maybe: unknown = 10;
// maybe.toFixed(); // Error: 'maybe' is of type 'unknown'.

if (typeof maybe === 'number') {
  maybe.toFixed(); // OK, TypeScript knows it's a number now.
}

function throwError(message: string): never {
  throw new Error(message);
}`
        },
      ],
    },
    {
      subtitle: 'Annotating Arrays and Objects',
      content: [
        "You can also annotate complex types like arrays and objects.",
        "For arrays, you use the type followed by `[]`.",
        {
            language: 'typescript',
            code: `let numbers: number[] = [1, 2, 3];
let names: Array<string> = ['Alice', 'Bob']; // Alternative generic syntax`
        },
        "For objects, you can define their 'shape' inline.",
        {
            language: 'typescript',
            code: `let user: { name: string; age: number; isActive: boolean };

user = {
    name: 'John Doe',
    age: 28,
    isActive: true
};`
        },
        "While inline object annotations work, it's often cleaner to use an `interface` or `type` alias for more complex objects, which we'll cover next."
      ]
    }
  ],
};
