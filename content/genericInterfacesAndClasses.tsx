import React from 'react';
import type { Page } from '../types';
import { GenericsIcon } from '../components/Icons';

export const genericInterfacesAndClassesPage: Page = {
  id: 'generic-interfaces-and-classes',
  title: 'Generic Interfaces & Classes',
  icon: <GenericsIcon />,
  sections: [
    {
      subtitle: 'Generic Interfaces',
      content: [
        "Just like with functions, you can make interfaces generic. This is useful when you want to create a 'container' or 'wrapper' interface that can hold different types of values while remaining type-safe.",
        "For example, you could define a generic `Box` interface that can hold any type of content.",
        {
          language: 'typescript',
          code: `interface Box<Type> {
  contents: Type;
}

let boxOfString: Box<string> = { contents: "hello" };
let boxOfNumber: Box<number> = { contents: 100 };
let boxOfBoolean: Box<boolean> = { contents: true };`
        },
        "This allows you to create a common shape for objects that can be used with a variety of types."
      ]
    },
    {
      subtitle: 'Generic Classes',
      content: [
        "Classes can also be made generic. A generic class has a generic type parameter list in angle brackets (`<>`) following the name of the class.",
        "This is very common for creating data structures, like a stack, queue, or a more general-purpose data store, that can work with any data type.",
        {
          language: 'typescript',
          code: `class DataStore<T> {
  private data: T[] = [];

  addItem(item: T): void {
    this.data.push(item);
  }

  getItems(): T[] {
    return [...this.data];
  }
}

// A data store for numbers
const numberStore = new DataStore<number>();
numberStore.addItem(10);
numberStore.addItem(20);
// numberStore.addItem("30"); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.
console.log(numberStore.getItems()); // [10, 20]

// A data store for strings
const stringStore = new DataStore<string>();
stringStore.addItem("apple");
stringStore.addItem("banana");
console.log(stringStore.getItems()); // ["apple", "banana"]`
        },
      ]
    }
  ]
};