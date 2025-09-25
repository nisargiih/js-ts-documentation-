import React from 'react';
import type { Page } from '../types';
import { OperatorsIcon, ConditionalsIcon, LoopsIcon } from '../components/Icons';

export const operatorsAndControlFlowPage: Page = {
    id: 'operators-and-control-flow',
    title: 'Operators & Control Flow',
    icon: <OperatorsIcon />,
    sections: [
        {
            subtitle: 'Operators',
            content: [
                "JavaScript includes a full range of operators.",
                [
                    "Arithmetic: `+`, `-`, `*`, `/`, `%` (modulus), `**` (exponentiation), `++` (increment), `--` (decrement).",
                    "Assignment: `=`, `+=`, `-=`, `*=`, `/=`, etc.",
                    "Comparison: `==` (loose equals), `!=`, `===` (strict equals), `!==`, `>`, `<`, `>=`, `<=`, `?` (ternary operator).",
                    "Logical: `&&` (AND), `||` (OR), `!` (NOT).",
                    "Bitwise: `&`, `|`, `^`, `~`, `<<`, `>>`."
                ]
            ]
        },
        {
            subtitle: 'Conditional Statements',
            icon: <ConditionalsIcon />,
            content: [
                "`if...else` statements allow you to execute code based on a condition.",
                {
                    language: 'javascript',
                    code: `const hour = new Date().getHours();
if (hour < 12) {
  console.log("Good morning!");
} else if (hour < 18) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}`
                },
                "`switch` statements are useful for comparing a value against multiple variants.",
                {
                    language: 'javascript',
                    code: `const day = new Date().getDay();
switch (day) {
  case 0:
    console.log("Sunday");
    break;
  case 6:
    console.log("Saturday");
    break;
  default:
    console.log("Weekday");
}`
                }
            ]
        },
        {
            subtitle: 'Loops',
            icon: <LoopsIcon />,
            content: [
                "Loops are used to execute a block of code repeatedly.",
                [
                    "`for`: The classic loop.",
                    "`while`: Loops as long as a condition is true.",
                    "`do...while`: A variant of the while loop which executes at least once.",
                    "`for...of`: Iterates over iterable objects like arrays and strings.",
                    "`for...in`: Iterates over the properties of an object."
                ],
                {
                    language: 'javascript',
                    code: `const fruits = ['apple', 'banana', 'cherry'];

// for loop
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// for...of loop
for (const fruit of fruits) {
  console.log(fruit);
}`
                }
            ]
        }
    ]
};
