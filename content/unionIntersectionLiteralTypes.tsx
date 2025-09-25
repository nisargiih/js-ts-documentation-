import React from 'react';
import type { Page } from '../types';
import { UnionIntersectionIcon } from '../components/Icons';

export const unionIntersectionLiteralTypesPage: Page = {
  id: 'union-intersection-literal-types',
  title: 'Union, Intersection, & Literal Types',
  icon: <UnionIntersectionIcon />,
  sections: [
    {
      subtitle: 'Union Types (`|`)',
      content: [
        "A union type describes a value that can be one of several types. We use the vertical bar (`|`) to separate each type, so `number | string | boolean` is the type of a value that can be a `number`, a `string`, or a `boolean`.",
        "Unions are powerful for modeling data that can come in different forms.",
        {
          language: 'typescript',
          code: `function printId(id: number | string) {
  console.log("Your ID is: " + id);
}

printId(101);       // OK
printId("202");     // OK
// printId({ myID: 22342 }); // Error

// When using a union type, you can only access members that are common to all types in the union.
// To use methods specific to a type, you must first 'narrow' the type.
function processId(id: number | string) {
    if (typeof id === "string") {
        // Here, TypeScript knows 'id' is a 'string'
        console.log(id.toUpperCase());
    } else {
        // Here, it must be a 'number'
        console.log(id.toFixed(2));
    }
}`
        }
      ]
    },
    {
        subtitle: 'Intersection Types (`&`)',
        content: [
            "An intersection type combines multiple types into one. This allows you to add together existing types to get a single type that has all the features you need. An object of this type will have all members of all types in the intersection.",
            "This is particularly useful for mixing and matching behaviors from different sources.",
            {
                language: 'typescript',
                code: `interface Draggable {
  drag: () => void;
}

interface Resizable {
  resize: () => void;
}

type UIWidget = Draggable & Resizable;

let textBox: UIWidget = {
  drag: () => { console.log('Dragging...'); },
  resize: () => { console.log('Resizing...'); }
};

textBox.drag();
textBox.resize();`
            }
        ]
    },
    {
      subtitle: 'Literal Types',
      content: [
        "Literal types allow you to specify the exact value a string, number, or boolean must have. In practice, they are most useful when combined into unions to create a type that accepts only a specific set of known values.",
        "This provides excellent autocompletion and prevents bugs from typos or invalid values.",
        {
          language: 'typescript',
          code: `type Alignment = "left" | "center" | "right";
type Result = "success" | "failure";
type AnimationSpeed = 1 | 2 | 3;

function setAlignment(align: Alignment) {
  // ...
}

setAlignment("center"); // OK
// setAlignment("middle"); // Error: Argument of type '"middle"' is not assignable to parameter of type 'Alignment'.`
        }
      ]
    }
  ]
};