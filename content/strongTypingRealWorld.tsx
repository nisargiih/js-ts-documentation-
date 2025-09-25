import React from 'react';
import type { Page } from '../types';
import { StrongTypingIcon } from '../components/Icons';

export const strongTypingRealWorldPage: Page = {
  id: 'strong-typing-real-world',
  title: 'Real-World Strong Typing',
  icon: <StrongTypingIcon />,
  sections: [
    {
      subtitle: 'Beyond the Basics',
      content: [
        "Writing effective TypeScript goes beyond just adding `:string` or `:number` to your variables. To get the most out of the language and build truly robust applications, you need to adopt a mindset of strong typing and apply certain best practices consistently.",
        "This page outlines key strategies for leveraging TypeScript's type system to its full potential in real-world projects.",
      ]
    },
    {
      subtitle: 'Avoid `any` at All Costs',
      content: [
        "The `any` type is an escape hatch that opts out of type checking. While it can be useful during migration from JavaScript, its overuse defeats the entire purpose of TypeScript and can hide serious bugs. It has been called the 'bilge pump' of the type system for a reason.",
        "**Best Practice**: Use `unknown` instead of `any`. The `unknown` type represents a value that could be anything, but it forces you to perform a type check before you can use it. This preserves type safety.",
        {
          language: 'typescript',
          code: `function processData(data: unknown) {
  // typeof data.name; // Error: 'data' is of type 'unknown'.

  if (typeof data === 'object' && data !== null && 'name' in data) {
    // TypeScript now knows data has a 'name' property
    // (though 'name' itself is still unknown)
    console.log((data as { name: string }).name);
  }
}`
        }
      ]
    },
    {
      subtitle: 'Enable `strict` Mode',
      content: [
        "In your `tsconfig.json`, the single most important setting for type safety is `\"strict\": true`. This flag enables a suite of checks that catch a huge range of common errors.",
        "Key features of `strict` mode include:",
        [
          "`noImplicitAny`: You must explicitly type variables that cannot be inferred.",
          "`strictNullChecks`: `null` and `undefined` are treated as distinct types, preventing countless 'cannot read property of undefined' errors.",
          "`strictFunctionTypes`: Ensures correct type checking for function parameters.",
        ],
        "Always start new projects with `strict: true`. While it can be harder to adopt in an existing codebase, the long-term benefits in bug reduction are immense."
      ]
    },
    {
      subtitle: 'Don\'t Repeat Yourself: Use Utility Types',
      content: [
        "Often, you'll need a type that is a slight variation of another type. Instead of defining a whole new interface, use TypeScript's built-in utility types to transform existing types.",
        [
          "**Updating a User**: Need to represent a user update payload where all fields are optional? Use `Partial<User>`.",
          "**Creating a Summary**: Need a type with just a few properties from a larger object? Use `Pick<User, 'id' | 'name'>`.",
          "**Hiding Private Data**: Need a public user type that omits sensitive fields? Use `Omit<User, 'passwordHash' | 'salt'>`.",
        ],
        "Using utility types keeps your type definitions concise and your intent clear."
      ]
    },
    {
      subtitle: 'Validate at the Boundary',
      content: [
        "TypeScript's type safety is a compile-time construct. It disappears at runtime. This means any data coming into your application from an external source (like a user form, a REST API, or a file) is untyped and cannot be trusted.",
        "**Best Practice**: Validate all incoming data at the boundary of your application. Use a library like **Zod** or **io-ts** to parse and validate the data. This ensures that the data conforms to your TypeScript types before it flows through your system.",
        "This practice of runtime validation combined with static typing provides end-to-end type safety and makes your application incredibly resilient.",
        {
          language: 'typescript',
          code: `import { z } from 'zod';

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2),
});

// This function is a "type guard" at the boundary of your system
function handleApiRequest(requestBody: unknown) {
  try {
    const user = UserSchema.parse(requestBody);
    // From this point on, you can trust 'user' to have the correct shape and types.
    console.log('Valid user:', user.name);
  } catch (error) {
    // Handle validation errors
    console.error('Invalid request body:', error);
  }
}`
        }
      ]
    }
  ]
};