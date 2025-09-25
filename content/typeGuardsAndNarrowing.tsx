import React from 'react';
import type { Page } from '../types';
import { TypeGuardIcon } from '../components/Icons';

export const typeGuardsAndNarrowingPage: Page = {
  id: 'type-guards-and-narrowing',
  title: 'Type Guards & Narrowing',
  icon: <TypeGuardIcon />,
  sections: [
    {
      subtitle: 'What is Type Narrowing?',
      content: [
        "Type narrowing is the process of moving a type from a less precise type to a more precise type. When working with union types, it's common to need to check the 'current' type of a variable before you can perform certain operations on it.",
        "Inside a conditional block, TypeScript can analyze your code and deduce a more specific type for a variable. This process is called narrowing.",
        {
          language: 'typescript',
          code: `function processInput(input: string | number) {
  // Here, 'input' is 'string | number'
  if (typeof input === 'string') {
    // Inside this block, TypeScript knows 'input' is a 'string'
    return input.toUpperCase();
  } else {
    // Inside this block, TypeScript knows 'input' is a 'number'
    return input.toFixed(2);
  }
}`
        }
      ]
    },
    {
        subtitle: 'Built-in Type Guards',
        content: [
            "JavaScript has several operators that TypeScript can use to narrow types.",
            [
                "`typeof`: Checks for primitive types like `string`, `number`, `boolean`, `symbol`, `undefined`, `object`, and `function`.",
                "`instanceof`: Checks if a value is an instance of a specific class or constructor function.",
                "Truthiness: Checking if a value is 'truthy' (not `null`, `undefined`, `0`, `false`, or `''`) can eliminate `null` and `undefined` from a type.",
                "`in` operator: Checks if an object has a specific property."
            ],
            {
                language: 'typescript',
                code: `// instanceof example
class Fish { swim() {} }
class Bird { fly() {} }
function move(pet: Fish | Bird) {
  if (pet instanceof Fish) {
    pet.swim();
  } else {
    pet.fly();
  }
}

// 'in' operator example
interface A { x: number };
interface B { y: string };
function process(val: A | B) {
    if ('x' in val) {
        // val is of type A
        console.log(val.x);
    } else {
        // val is of type B
        console.log(val.y);
    }
}`
            }
        ]
    },
    {
      subtitle: 'User-Defined Type Guards (Type Predicates)',
      content: [
        "Sometimes the built-in guards aren't enough, and you need to write a function to perform a custom type check. A user-defined type guard is a special function that returns a boolean, but it also has a special return type called a 'type predicate'.",
        "A type predicate has the form `parameterName is Type`. When the function returns `true`, TypeScript will narrow the variable's type to `Type` within the conditional block.",
        {
          language: 'typescript',
          code: `interface Fish {
  swim: () => void;
  name: string;
}
interface Bird {
  fly: () => void;
  name: string;
}

// This is the user-defined type guard
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function getPetAction(pet: Fish | Bird) {
  if (isFish(pet)) {
    // Inside this block, 'pet' is known to be of type 'Fish'
    pet.swim();
  } else {
    // 'pet' must be a 'Bird' here
    pet.fly();
  }
}`
        },
        "This allows you to encapsulate complex checking logic into a single function while still getting the full benefits of type narrowing."
      ]
    }
  ]
};