import React from 'react';
import type { Page } from '../types';
import { ObjectsIcon, ArraysIcon, TemplateLiteralsIcon } from '../components/Icons';

export const objectsAndArraysPage: Page = {
    id: 'objects-and-arrays',
    title: 'Objects & Arrays',
    icon: <ObjectsIcon />,
    sections: [
        {
            subtitle: 'Objects',
            content: [
                "Objects are collections of key-value pairs. The values can be properties or functions (methods).",
                {
                    language: 'javascript',
                    code: `const car = {
  make: "Honda",
  model: "Civic",
  year: 2022,
  start: function() {
    console.log("Engine started!");
  }
};

console.log(car.make); // Accessing property
car.start(); // Calling a method`
                },
                "You can also access properties using bracket notation, which is useful for dynamic property names: `car['model']`."
            ]
        },
        {
            subtitle: 'Arrays',
            icon: <ArraysIcon />,
            content: [
                "Arrays are a special type of object used for storing ordered collections of items.",
                {
                    language: 'javascript',
                    code: `const colors = ["red", "green", "blue"];
console.log(colors[0]); // "red"
colors.push("yellow"); // Adds an item to the end
console.log(colors.length); // 4`
                },
                "Arrays come with many useful built-in methods, such as `map`, `filter`, `reduce`, `forEach`, `slice`, `splice`, etc., which are essential for data manipulation."
            ]
        },
        {
            subtitle: 'Template Literals & Destructuring (ES6+)',
            icon: <TemplateLiteralsIcon />,
            content: [
                "ES6 introduced powerful features for working with strings and data structures.",
                "Template Literals allow for embedded expressions and multi-line strings using back-ticks (``).",
                {
                    language: 'javascript',
                    code: `const name = "Alice";
const greeting = \`Hello, \${name}!
This is a multi-line string.\`;
console.log(greeting);`
                },
                "Destructuring provides an easy way to unpack values from arrays or properties from objects into distinct variables.",
                {
                    language: 'javascript',
                    code: `// Object Destructuring
const { make, model } = car;
console.log(make, model); // "Honda Civic"

// Array Destructuring
const [firstColor, secondColor] = colors;
console.log(firstColor, secondColor); // "red green"`
                }
            ]
        }
    ]
};
