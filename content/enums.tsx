import React from 'react';
import type { Page } from '../types';
import { EnumsIcon } from '../components/Icons';

export const enumsPage: Page = {
  id: 'enums',
  title: 'Enums',
  icon: <EnumsIcon />,
  sections: [
    {
      subtitle: 'What are Enums?',
      content: [
        "Enums (short for enumerations) are a feature that allows you to define a set of named constants. Using enums can make it easier to document intent, or create a set of distinct cases. TypeScript provides both numeric and string-based enums.",
        "They are useful when you have a value that can only be one of a small set of possible values, such as the days of the week, directions, or user roles."
      ]
    },
    {
      subtitle: 'Numeric Enums',
      content: [
        "By default, enums are number-based. They will auto-increment from `0`.",
        {
          language: 'typescript',
          code: `enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let myDirection: Direction = Direction.Up;
console.log(myDirection); // 0`
        },
        "You can also initialize the first member, and the rest will auto-increment from there.",
        {
          language: 'typescript',
          code: `enum Status {
  Pending = 1,
  InProgress, // 2
  Completed,  // 3
  Failed      // 4
}`
        }
      ]
    },
    {
      subtitle: 'String Enums',
      content: [
        "String enums are a popular choice because they are more readable and provide meaningful values when your code is running and being debugged.",
        "In a string enum, each member has to be constant-initialized with a string literal, or with another string enum member.",
        {
          language: 'typescript',
          code: `enum UserRole {
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  GUEST = 'GUEST'
}

function checkUserRole(role: UserRole) {
  if (role === UserRole.ADMIN) {
    console.log('User is an administrator.');
  }
}

checkUserRole(UserRole.ADMIN); // "User is an administrator."`
        },
        "Unlike numeric enums, string enums do not have an auto-incrementing behavior."
      ]
    }
  ]
};
