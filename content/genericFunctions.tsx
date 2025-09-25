import React from 'react';
import type { Page } from '../types';
import { GenericsIcon } from '../components/Icons';

export const genericFunctionsPage: Page = {
  id: 'generic-functions',
  title: 'Generic Functions',
  icon: <GenericsIcon />,
  sections: [
    {
      subtitle: 'The Problem: Losing Type Information',
      content: [
        "Generics are one of the core features of TypeScript, allowing you to write flexible, reusable code that can work over a variety of types. Let's consider an 'identity' function. An identity function is a function that will return back whatever is passed in.",
        "Without generics, we would either have to give the identity function a specific type or use `any`.",
        {
          language: 'typescript',
          code: `function identity(arg: any): any {
  return arg;
}

// The problem with 'any' is that we lose type information.
let output = identity("myString"); // type of output is 'any', not 'string'
// We've lost the information that the output will be of the same type as the input.`
        }
      ]
    },
    {
      subtitle: 'Creating a Generic Function',
      content: [
        "To solve this, we introduce a 'type variable', a special kind of variable that works on types rather than values. We'll call it `Type` here, but it's common to see `T` as a convention.",
        "This allows us to capture the type the user provides and use it to denote what is being returned. The function is now 'generic' because it works over a range of types.",
        {
          language: 'typescript',
          code: `function identity<Type>(arg: Type): Type {
  return arg;
}

// Now when we call it, the type information is preserved.
let outputString = identity<string>("myString"); // type of outputString is 'string'
let outputNumber = identity<number>(100);       // type of outputNumber is 'number'`
        },
      ]
    },
    {
      subtitle: 'Type Inference with Generics',
      content: [
        "In the previous example, we explicitly passed the type as `identity<string>`. However, in most cases, TypeScript is smart enough to infer the type for you based on the argument you pass in.",
        "This makes the code cleaner and more readable without sacrificing type safety.",
        {
          language: 'typescript',
          code: `// We don't have to explicitly pass the type; TypeScript infers it.
let output = identity("myString"); // type of output is 'string'

// The type argument is inferred to be 'string' because of the argument.
console.log(typeof output); // "string"`
        },
        "This automatic inference is a key reason why generics are so powerful and easy to use in practice."
      ]
    }
  ]
};