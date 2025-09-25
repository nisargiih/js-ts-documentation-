import React from 'react';
import type { Page } from '../types';
import { TypeManipulationIcon } from '../components/Icons';

export const advancedTypeManipulationPage: Page = {
  id: 'advanced-type-manipulation',
  title: 'Advanced Type Manipulation',
  icon: <TypeManipulationIcon />,
  sections: [
    {
      subtitle: 'Conditional Types',
      content: [
        "Conditional types allow you to choose a type based on a condition. They take a form that looks like a ternary operator in JavaScript: `SomeType extends OtherType ? TrueType : FalseType;`",
        "This feature is a building block for many advanced patterns and utility types.",
        {
          language: 'typescript',
          code: `interface IdLabel { id: number; }
interface NameLabel { name: string; }

// A conditional type
type NameOrId<T extends number | string> = T extends number ? IdLabel : NameLabel;

function createLabel<T extends number | string>(idOrName: T): NameOrId<T> {
  throw "unimplemented";
}

let a = createLabel("typescript"); // Type is NameLabel
let b = createLabel(2.8);      // Type is IdLabel
let c = createLabel(Math.random() > 0.5 ? "hello" : 42); // Type is NameLabel | IdLabel`
        }
      ]
    },
    {
        subtitle: 'Mapped Types',
        content: [
            "Mapped types allow you to create new types based on the properties of an existing type. You can transform each property in the old type into a new property in the new type.",
            "The syntax `[Property in keyof Type]` iterates through the keys of a type. This is how many utility types like `Readonly`, `Partial`, and `Pick` are implemented under the hood.",
            {
                language: 'typescript',
                code: `// A handmade version of the Partial<T> utility type
type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

// A type that transforms all properties of T to be boolean flags
type Flags<T> = {
  [P in keyof T]: boolean;
};

interface User {
  name: string;
  age: number;
}

type UserFlags = Flags<User>;
// The resulting type is:
// {
//   name: boolean;
//   age: boolean;
// }`
            }
        ]
    },
    {
      subtitle: 'Template Literal Types',
      content: [
        "Template literal types build on string literal types, and have the ability to expand into many strings via unions. They have the same syntax as template literal strings in JavaScript, but are used in type positions.",
        "They can be used to create complex, type-safe string formats.",
        {
          language: 'typescript',
          code: `type World = "world";
type Greeting = \`hello \${World}\`; // type Greeting = "hello world"

type EmailLocaleIDs = "welcome_email" | "email_heading";
type FooterLocaleIDs = "footer_title" | "footer_sendoff";

type AllLocaleIDs = \`\${EmailLocaleIDs | FooterLocaleIDs}_id\`;
// type AllLocaleIDs = "welcome_email_id" | "email_heading_id" | "footer_title_id" | "footer_sendoff_id"

// You can also manipulate strings with intrinsic keywords
type LoudGreeting = \`HELLO \${Uppercase<World>}\`; // "HELLO WORLD"`
        }
      ]
    },
    {
        subtitle: 'Recursive Types',
        content: [
            "A recursive type is a type that refers to itself in its own definition. This is essential for modeling data structures that can be nested, like trees, linked lists, or JSON objects.",
            "TypeScript is smart enough to handle these self-references without causing an infinite loop during type-checking.",
            {
                language: 'typescript',
                code: `// A classic example: A tree-like structure
type TreeNode<T> = {
  value: T;
  children?: TreeNode<T>[];
};

const fileSystemTree: TreeNode<string> = {
  value: "/",
  children: [
    { value: "home", children: [{ value: "user" }] },
    { value: "etc" }
  ]
};

// Another example: JSON-like structure
type JsonValue =
  | string
  | number
  | boolean
  | null
  | { [key: string]: JsonValue }
  | JsonValue[];

const myJson: JsonValue = {
    name: "data",
    items: [1, "two", true]
};`
            }
        ]
    }
  ]
};