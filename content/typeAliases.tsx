import React from 'react';
import type { Page } from '../types';
import { TypeAliasesIcon } from '../components/Icons';

export const typeAliasesPage: Page = {
  id: 'type-aliases',
  title: 'Type Aliases',
  icon: <TypeAliasesIcon />,
  sections: [
    {
      subtitle: 'What are Type Aliases?',
      content: [
        "A type alias is a new name for a type. Type aliases can be used for any type, not just objects. For example, you can create a type alias for a union of string literals, a primitive, or a complex object.",
        "You define a type alias using the `type` keyword.",
        {
          language: 'typescript',
          code: `type Point = {
  x: number;
  y: number;
};

type ID = string | number; // Union type

type Status = 'pending' | 'active' | 'inactive'; // String literal type

let myId: ID = '12345';
myId = 12345; // Also OK

let userStatus: Status = 'active';
// userStatus = 'deleted'; // Error`
        }
      ]
    },
    {
      subtitle: 'Interfaces vs. Type Aliases',
      content: [
        "Type aliases and interfaces are very similar, and in many cases you can choose between them freely. However, there are some key differences.",
        "The primary difference is that a `type` alias cannot be re-opened to add new properties, whereas an `interface` is always extendable.",
        [
            "Declaration Merging: An interface can be defined multiple times and will be merged into a single definition. This is useful for extending existing interfaces. A type alias cannot do this.",
            "Extensibility: Both can be extended, but the syntax differs. Interfaces use `extends`, while types use intersection (`&`).",
        ],
        {
            language: 'typescript',
            code: `// Interface merging
interface Box {
    height: number;
    width: number;
}
interface Box {
    scale: number;
}
// Box now has height, width, AND scale

// Type intersection
type Animal = {
    name: string;
}
type Bear = Animal & {
    honey: boolean;
}

const myBear: Bear = { name: 'Winnie', honey: true };`
        },
        "**Recommendation:** Use `interface` when defining the shape of an object or a class contract. Use `type` when you need to define a union, tuple, or a named primitive type. This convention is widely followed and makes code easier to understand."
      ]
    }
  ]
};
