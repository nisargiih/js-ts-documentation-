import React from 'react';
import type { Page } from '../types';
import { TypeInferenceIcon } from '../components/Icons';

export const typeInferencePage: Page = {
  id: 'type-inference',
  title: 'Type Inference',
  icon: <TypeInferenceIcon />,
  sections: [
    {
      subtitle: 'What is Type Inference?',
      content: [
        "In many cases, TypeScript is smart enough to figure out the type of a variable on its own, without you having to write an explicit type annotation. This is called type inference.",
        "When you declare a variable and initialize it in the same statement, TypeScript will infer the type based on the value you assign.",
        {
          language: 'typescript',
          code: `let name = 'Alice'; // TypeScript infers 'string'
let age = 30; // TypeScript infers 'number'
let isDone = false; // TypeScript infers 'boolean'

// name = 123; // Error: Type 'number' is not assignable to type 'string'.`
        },
        "This makes your code less verbose while still providing the safety of static typing."
      ]
    },
    {
      subtitle: 'How it Works & Best Practices',
      content: [
        "TypeScript's inference is quite powerful. It also works for more complex types like arrays and objects.",
        {
            language: 'typescript',
            code: `const numbers = [1, 2, 3]; // TypeScript infers 'number[]'

const user = {
    name: "John",
    id: 1
}; // TypeScript infers '{ name: string; id: number; }'`
        },
        "The general rule is: if TypeScript can figure out the type, let it. This keeps your code clean and readable.",
        [
            "Do rely on inference for variables and members that are initialized immediately.",
            "Do not rely on inference if you initialize a variable without a value. TypeScript will infer `any` unless you provide a type.",
            "Do provide explicit annotations for function parameters, as TypeScript cannot infer their types from context.",
            "Do provide explicit annotations for function return types when the function is complex, to ensure it returns the type you expect."
        ],
        {
            language: 'typescript',
            code: `// Best practice: Annotate function parameters
function greet(name: string) {
    // Return type is inferred as 'string', which is fine here
    return "Hello, " + name;
}

// Best practice: Annotate when a variable is not initialized
let score: number;
score = 100; // OK
// score = "100"; // Error`
        }
      ]
    }
  ]
};
