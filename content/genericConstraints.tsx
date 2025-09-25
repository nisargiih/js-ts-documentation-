import React from 'react';
import type { Page } from '../types';
import { GenericsIcon } from '../components/Icons';

export const genericConstraintsPage: Page = {
  id: 'generic-constraints',
  title: 'Generic Constraints',
  icon: <GenericsIcon />,
  sections: [
    {
      subtitle: 'Why Use Constraints?',
      content: [
        "Sometimes you want to write a generic function that works on a set of types, but you need to know something about what properties those types have. For example, imagine a function that logs the length of its argument. You might try to write it like this:",
        {
          language: 'typescript',
          code: `function loggingIdentity<T>(arg: T): T {
  // console.log(arg.length); // Error: Property 'length' does not exist on type 'T'.
  return arg;
}`
        },
        "This code causes an error because the generic type `T` doesn't guarantee that it will have a `.length` property. The `arg` could be a `number` or a `boolean`, which don't have this property. To fix this, we need to add a constraint."
      ]
    },
    {
      subtitle: 'Creating a Constraint',
      content: [
        "We can constrain a generic type to only accept types that have a specific set of properties. We do this by creating an interface that defines the constraint and using the `extends` keyword.",
        "This tells TypeScript that the generic type `T` must have all the properties defined in the `Lengthwise` interface.",
        {
          language: 'typescript',
          code: `interface Lengthwise {
  length: number;
}

function loggingIdentity<T extends Lengthwise>(arg: T): T {
  console.log(arg.length); // Now it's OK, because T is guaranteed to have a .length property.
  return arg;
}

loggingIdentity("hello"); // OK, string has a length property
loggingIdentity([1, 2, 3]); // OK, array has a length property
// loggingIdentity(123); // Error: Argument of type 'number' is not assignable to parameter of type 'Lengthwise'.`
        },
      ]
    },
    {
      subtitle: 'Using `keyof` in Constraints',
      content: [
        "A more advanced constraint involves `keyof`. The `keyof` operator takes an object type and produces a string or numeric literal union of its keys.",
        "This is useful for creating type-safe functions that look up properties on an object.",
        {
          language: 'typescript',
          code: `function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

let person = { name: "Alice", age: 30 };

let personName = getProperty(person, "name"); // OK, type of personName is string
let personAge = getProperty(person, "age");   // OK, type of personAge is number

// let personLocation = getProperty(person, "location"); // Error: Argument of type '"location"' is not assignable to parameter of type '"name" | "age"'.`
        },
        "This pattern ensures that you can't try to access a property that doesn't exist on the object, preventing runtime errors."
      ]
    }
  ]
};