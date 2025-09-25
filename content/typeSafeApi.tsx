import React from 'react';
import type { Page } from '../types';
import { ApiIcon } from '../components/Icons';

export const typeSafeApiPage: Page = {
  id: 'type-safe-api',
  title: 'Type-Safe API Calls',
  icon: <ApiIcon />,
  sections: [
    {
      subtitle: 'The Problem: Trusting External Data',
      content: [
        "When you fetch data from an external API, TypeScript has no way of knowing the shape of that data at compile time. By default, the response from a `.json()` call is of type `any`. This creates a hole in your type safety, as you could easily misspell a property name or assume a value is a `string` when it's actually a `number`, leading to runtime errors.",
        "The solution is to define what you expect the API to return and then ensure the data conforms to that expectation.",
      ]
    },
    {
      subtitle: 'Typing `fetch` Requests',
      content: [
        "The first step is to define an `interface` or `type` that describes the structure of the JSON data you expect to receive.",
        "Then, you can use this type to tell TypeScript what to expect from the `fetch` call. This gives you autocompletion and type checking when you use the data.",
        {
          language: 'typescript',
          code: `// 1. Define the shape of the data
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function fetchTodo(): Promise<Todo> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  // 2. Tell TypeScript to expect the JSON to match the Todo interface
  const data: Todo = await response.json();
  
  return data;
}

fetchTodo().then(todo => {
  console.log(todo.title); // Autocompletes correctly
  // console.log(todo.description); // Error: Property 'description' does not exist on type 'Todo'.
});`
        },
        "This is a huge improvement, but it relies on a promise: you are promising the compiler that the API will actually return data in this shape. What if it doesn't?"
      ]
    },
    {
      subtitle: 'Runtime Validation with Zod',
      content: [
        "To achieve true end-to-end type safety, you need to validate the data at runtime, when it enters your application from the external API. This ensures the data structure is what you expect, even if the API changes.",
        "**Zod** is a popular library for this. It's a TypeScript-first schema declaration and validation library. You define a schema, and Zod can both parse the incoming data (throwing an error if it doesn't match) and infer the static TypeScript type from the schema.",
        {
          language: 'bash',
          code: `npm install zod`
        },
        {
          language: 'typescript',
          code: `import { z } from 'zod';

// 1. Define a schema for validation
const TodoSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
});

// 2. Infer the TypeScript type directly from the schema
type Todo = z.infer<typeof TodoSchema>;

async function fetchAndValidateTodo(): Promise<Todo> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  const rawData = await response.json();

  // 3. Parse the data. This will throw an error if the data is not the correct shape.
  const validatedData = TodoSchema.parse(rawData);

  return validatedData;
}

fetchAndValidateTodo().then(todo => {
    console.log('Validated data:', todo.title);
}).catch(error => {
    console.error('Validation failed:', error);
});`
        },
        "Using a library like Zod makes your application much more resilient to unexpected API changes and guarantees that the data flowing through your app is always in the correct shape."
      ]
    }
  ]
};