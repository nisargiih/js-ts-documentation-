import React from 'react';
import type { Page } from '../types';
import { InterfacesIcon } from '../components/Icons';

export const interfacesPage: Page = {
  id: 'interfaces',
  title: 'Interfaces',
  icon: <InterfacesIcon />,
  sections: [
    {
      subtitle: 'Defining an Interface',
      content: [
        "An interface is a way to define a 'contract' for an object's shape in TypeScript. It specifies the properties and methods that an object must have. If an object is said to implement an interface, it must adhere to the structure defined by that interface.",
        "This is a core concept in TypeScript for ensuring objects have the correct shape.",
        {
          language: 'typescript',
          code: `interface User {
  name: string;
  age: number;
  id: number;
}

const user: User = {
  name: 'Alice',
  age: 30,
  id: 1
};

// This would cause an error because 'age' is missing.
// const user2: User = { name: 'Bob', id: 2 };`
        }
      ]
    },
    {
      subtitle: 'Optional & Readonly Properties',
      content: [
        "You can mark properties in an interface as optional or readonly.",
        "Optional Properties: Not all properties of an object may be required. You can mark a property as optional by adding a `?` after its name.",
        "Readonly Properties: Some properties should not be modified after an object is created. You can specify this by putting `readonly` before the property name.",
        {
            language: 'typescript',
            code: `interface Point {
  readonly x: number;
  readonly y: number;
  label?: string; // Optional property
}

const p1: Point = { x: 10, y: 20 };
// p1.x = 5; // Error: Cannot assign to 'x' because it is a read-only property.

const p2: Point = { x: 5, y: 15, label: 'Start' }; // OK`
        }
      ]
    },
    {
        subtitle: 'Extending Interfaces',
        content: [
            "Interfaces can extend each other, allowing you to build more complex interfaces by composing simpler ones. This is a powerful way to reuse common property definitions.",
            "You use the `extends` keyword to inherit from one or more base interfaces.",
            {
                language: 'typescript',
                code: `interface Shape {
    color: string;
}

interface PenStroke {
    penWidth: number;
}

interface Square extends Shape, PenStroke {
    sideLength: number;
}

const mySquare: Square = {
    color: 'blue',
    penWidth: 5,
    sideLength: 10
};`
            }
        ]
    }
  ],
};
