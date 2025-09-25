import React from 'react';
import type { Page } from '../types';
import { ObjectArrayIndexIcon } from '../components/Icons';

export const advancedObjectArrayTypesPage: Page = {
  id: 'advanced-object-array-types',
  title: 'Advanced Object & Array Types',
  icon: <ObjectArrayIndexIcon />,
  sections: [
    {
      subtitle: 'Tuple Types',
      content: [
        "A tuple is a typed array with a pre-defined length and types for each index. They are useful when you want to represent a value as a pair or group of related items, such as an RGB color value or a key-value pair.",
        "Unlike regular arrays, the order and type of elements in a tuple are fixed.",
        {
          language: 'typescript',
          code: `// A tuple to represent a user record: [id, name, isActive]
let user: [number, string, boolean];

user = [1, 'Alice', true]; // OK

// user = ['Alice', 1, true]; // Error: Type 'string' is not assignable to type 'number'.
// user = [2, 'Bob']; // Error: Property '2' is missing in type '[number, string]' but required in type '[number, string, boolean]'.`
        },
        "Tuples provide stricter guarantees about the structure of your array-like data."
      ]
    },
    {
      subtitle: 'The readonly Modifier',
      content: [
        "The `readonly` keyword can be used to create immutable data structures. When applied to an array or tuple, it prevents elements from being added, removed, or reassigned.",
        "This is a great way to enforce functional programming principles and prevent accidental mutations of data.",
        "There are two syntaxes for readonly arrays: `readonly T[]` and `ReadonlyArray<T>`.",
        {
          language: 'typescript',
          code: `const numbers: readonly number[] = [1, 2, 3, 4, 5];

// numbers.push(6); // Error: Property 'push' does not exist on type 'readonly number[]'.
// numbers[0] = 0; // Error: Index signature in type 'readonly number[]' only permits reading.

// Using the generic ReadonlyArray type
const names: ReadonlyArray<string> = ['Alice', 'Bob'];`
        },
        "The same modifier can be applied to tuples to make them fully immutable.",
        {
            language: 'typescript',
            code: `const origin: readonly [number, number] = [0, 0];

// origin[0] = 10; // Error: Cannot assign to '0' because it is a read-only property.`
        }
      ]
    },
    {
      subtitle: 'Index Signatures',
      content: [
        "Index signatures are used to type objects where you don't know the property names ahead of time, but you do know the type of the values. This is common for dynamic data, dictionaries, or caches.",
        "The syntax `[key: T]: U` defines that all properties with a key of type `T` must have a value of type `U`.",
        {
          language: 'typescript',
          code: `interface UserScores {
  [key: string]: number; // Index signature
}

const scores: UserScores = {
  'Alice': 100,
  'Bob': 95,
  'Charlie': 88
};

const bobsScore = scores['Bob']; // 95
// scores['David'] = '70'; // Error: Type 'string' is not assignable to type 'number'.`
        },
        "You can have other explicitly named properties alongside an index signature, but they must match the value type of the signature.",
        {
            language: 'typescript',
            code: `interface AppConfig {
  [key: string]: string | number; // Values can be string or number
  appName: string; // This is OK, string is assignable to 'string | number'
  version: number; // This is also OK
  // isProduction: boolean; // Error: boolean is not assignable to 'string | number'
}`
        }
      ]
    }
  ]
};