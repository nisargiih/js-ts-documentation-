import React from 'react';
import type { Page } from '../types';
import { UtilityTypesIcon } from '../components/Icons';

export const utilityTypesPage: Page = {
  id: 'utility-types',
  title: 'Utility Types',
  icon: <UtilityTypesIcon />,
  sections: [
    {
      subtitle: 'What are Utility Types?',
      content: [
        "TypeScript comes with a set of pre-defined generic types that assist in common type transformations. These are known as utility types. They provide convenient, reusable solutions for manipulating your types, making your code more concise and expressive.",
        "We'll cover some of the most frequently used utility types here.",
      ]
    },
    {
        subtitle: 'Modifying Properties: Partial, Required, Readonly',
        content: [
            "`Partial<Type>`: Constructs a type with all properties of `Type` set to optional. This is useful for creating objects that represent a partial update, like in a settings form.",
            "`Required<Type>`: Constructs a type consisting of all properties of `Type` set to required. The opposite of `Partial`.",
            "`Readonly<Type>`: Constructs a type with all properties of `Type` set to `readonly`, meaning the properties of the constructed type cannot be reassigned.",
            {
                language: 'typescript',
                code: `interface Todo {
  title: string;
  description?: string;
}

// All properties are now optional
const partialTodo: Partial<Todo> = { title: "Learn TypeScript" };

// All properties are now required
const requiredTodo: Required<Todo> = { title: "Master Generics", description: "It is important." };

// All properties are now readonly
const readonlyTodo: Readonly<Todo> = { title: "Finish docs" };
// readonlyTodo.title = "New title"; // Error`
            }
        ]
    },
    {
      subtitle: 'Selecting Properties: Pick & Omit',
      content: [
        "`Pick<Type, Keys>`: Constructs a type by picking the set of properties `Keys` (a string literal or union of string literals) from `Type`.",
        "`Omit<Type, Keys>`: Constructs a type by picking all properties from `Type` and then removing `Keys`. The opposite of `Pick`.",
        {
          language: 'typescript',
          code: `interface User {
  id: number;
  name: string;
  email: string;
  isAdmin: boolean;
}

// Creates a type with only 'name' and 'email'
type UserContactInfo = Pick<User, "name" | "email">;
const contact: UserContactInfo = { name: "Alice", email: "alice@example.com" };

// Creates a type with all properties EXCEPT 'isAdmin'
type RegularUser = Omit<User, "isAdmin">;
const regularUser: RegularUser = { id: 1, name: "Bob", email: "bob@example.com" };`
        }
      ]
    },
    {
        subtitle: 'Other Common Utilities',
        content: [
            "`Record<Keys, Type>`: Constructs an object type with a set of properties `Keys` of type `Type`. Useful for creating dictionaries or maps.",
            "`Exclude<UnionType, ExcludedMembers>`: Constructs a type by excluding from `UnionType` all union members that are assignable to `ExcludedMembers`.",
            "`Extract<Type, Union>`: Constructs a type by extracting from `Type` all union members that are assignable to `Union`.",
            "`Parameters<Type>` and `ReturnType<Type>`: Extract the parameter types (as a tuple) and return type of a function type, respectively.",
            {
                language: 'typescript',
                code: `// Record
type UserRoles = 'admin' | 'editor' | 'guest';
const rolePermissions: Record<UserRoles, boolean> = {
  admin: true,
  editor: true,
  guest: false,
};

// Exclude & Extract
type T0 = Exclude<"a" | "b" | "c", "a">; // "b" | "c"
type T1 = Extract<"a" | "b" | "c", "a" | "f">; // "a"

// Parameters & ReturnType
type MyFunc = (name: string, age: number) => boolean;
type MyFuncParams = Parameters<MyFunc>; // [string, number]
type MyFuncReturn = ReturnType<MyFunc>; // boolean`
            }
        ]
    }
  ]
};