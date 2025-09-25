import React from 'react';
import type { Page } from '../types';
import { FunctionsIcon } from '../components/Icons';

export const functionsInTypescriptPage: Page = {
  id: 'functions-in-typescript',
  title: 'Functions in TypeScript',
  icon: <FunctionsIcon />,
  sections: [
    {
      subtitle: 'Typing Functions',
      content: [
        "TypeScript allows you to add types to both the parameters and the return value of functions. This is a fundamental part of writing type-safe code.",
        "You add type annotations for parameters after the parameter name, and for the return value after the parameter list.",
        {
          language: 'typescript',
          code: `// Parameters 'a' and 'b' are typed as 'number'.
// The function is declared to return a 'number'.
function add(a: number, b: number): number {
  return a + b;
}

// If you forget to return a value, or return the wrong type,
// TypeScript will give you an error.
/*
function badAdd(a: number, b: number): number {
  console.log(a + b); // Error: A function whose declared type is not 'void' or 'any' must return a value.
}
*/`
        },
        "You can also type function expressions and arrow functions. TypeScript can often infer the return type, but it's good practice to be explicit, especially for complex functions.",
        {
          language: 'typescript',
          code: `// Typing an arrow function
const subtract = (x: number, y: number): number => {
  return x - y;
};

// You can also define the function's type separately
type MathOperation = (a: number, b: number) => number;

const multiply: MathOperation = (x, y) => x * y;`
        }
      ]
    },
    {
      subtitle: 'Optional & Default Parameters',
      content: [
        "JavaScript allows function parameters to be optional. TypeScript lets you formally declare this.",
        "An optional parameter is marked by adding a `?` after the parameter name. Optional parameters must appear after all required parameters.",
        {
          language: 'typescript',
          code: `function greet(name: string, greeting?: string) {
  if (greeting) {
    return \`\${greeting}, \${name}!\`;
  } else {
    return \`Hello, \${name}!\`;
  }
}

console.log(greet('Alice')); // "Hello, Alice!"
console.log(greet('Bob', 'Good morning')); // "Good morning, Bob!"`
        },
        "You can also provide a default value for a parameter. This makes the parameter optional and provides a value if one isn't passed. Default parameters don't have to appear after required ones, but it's generally clearer if they do.",
        {
            language: 'typescript',
            code: `function sendEmail(to: string, subject: string = 'No Subject') {
  console.log(\`Sending email to \${to} with subject: \${subject}\`);
}

sendEmail('test@example.com'); // "Sending email to test@example.com with subject: No Subject"
sendEmail('another@example.com', 'Meeting Reminder');`
        }
      ]
    },
    {
      subtitle: 'Rest Parameters',
      content: [
        "Rest parameters allow a function to accept an indefinite number of arguments as an array. This is useful when you want to work with multiple arguments but don't know how many there will be.",
        "You define rest parameters with the \`...\` syntax, and you must type them as an array.",
        {
          language: 'typescript',
          code: `function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(10, 20, 30, 40)); // 100`
        },
        "A function can only have one rest parameter, and it must be the last parameter in the function's parameter list."
      ]
    },
    {
        subtitle: 'Function Overloading',
        content: [
            "Function overloading allows you to define multiple signatures for a single function. This is useful when a function can be called with different types or numbers of arguments and may return different types of values.",
            "You provide a list of 'overload signatures', followed by one 'implementation signature' and the function body. TypeScript will only see the overload signatures when you call the function, providing strong type checking. The implementation signature must be general enough to be compatible with all the overloads.",
            {
                language: 'typescript',
                code: `// Overload signatures
function createDate(timestamp: number): Date;
function createDate(month: number, day: number, year: number): Date;

// Implementation signature (often uses 'any' or union types)
function createDate(monthOrTimestamp: number, day?: number, year?: number): Date {
  if (day !== undefined && year !== undefined) {
    return new Date(year, monthOrTimestamp, day);
  } else {
    return new Date(monthOrTimestamp);
  }
}

const d1 = createDate(1672531200000); // Uses the first overload
const d2 = createDate(0, 1, 2023);   // Uses the second overload

// const d3 = createDate(1, 2); // Error: No overload matches this call.`
            }
        ]
    }
  ]
};