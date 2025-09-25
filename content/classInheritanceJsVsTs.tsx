import React from 'react';
import type { Page } from '../types';
import { ClassCompareIcon } from '../components/Icons';

export const classInheritanceJsVsTsPage: Page = {
  id: 'class-inheritance-js-vs-ts',
  title: 'Class Inheritance: JS vs. TS',
  icon: <ClassCompareIcon />,
  sections: [
    {
      subtitle: 'Structured vs. Unstructured OOP',
      content: [
        "Both JavaScript (ES6+) and TypeScript support class-based object-oriented programming. However, TypeScript adds powerful features like visibility modifiers and typed properties that enable more structured, maintainable, and less error-prone OOP code.",
      ]
    },
    {
      subtitle: 'Class Inheritance in JavaScript',
      content: [
        "In JavaScript, all class members are public by default. While there's a convention to prefix private members with an underscore (`_`), it's not enforced. True private fields are a newer feature (`#field`), but they are less flexible than TypeScript's modifiers. There is no concept of `protected`.",
        {
          language: 'javascript',
          code: `class Animal {
  constructor(name) {
    this.name = name;
    this._age = 0; // Convention for 'private'
  }

  speak() {
    console.log(\`\${this.name} makes a noise.\`);
  }
  
  getAge() {
    return this._age;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  speak() {
    console.log(\`\${this.name} barks.\`);
  }
}

const dog = new Dog('Rex', 'Golden Retriever');
dog.speak(); // "Rex barks."
console.log(dog._age); // 0 -> Can be accessed and modified from outside, breaking encapsulation.`
        }
      ]
    },
    {
      subtitle: 'Class Inheritance in TypeScript',
      content: [
        "TypeScript introduces `public`, `private`, and `protected` access modifiers, which are enforced by the compiler. This allows for true encapsulation. It also requires you to declare and type all class properties, making the class's 'shape' explicit and clear.",
        {
          language: 'typescript',
          code: `interface IAnimal {
  name: string;
  speak(): void;
}

abstract class Animal implements IAnimal {
  public readonly name: string;
  private age: number;
  
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public abstract speak(): void; // Must be implemented by subclasses

  protected getAgeInDogYears(): number {
    return this.age * 7;
  }
}

class Dog extends Animal {
  constructor(name: string, age: number, public breed: string) {
    super(name, age);
  }

  public speak(): void {
    console.log(\`\${this.name} barks. It is \${this.getAgeInDogYears()} in dog years.\`);
  }
}

const dog = new Dog('Buddy', 4, 'Labrador');
dog.speak(); // "Buddy barks. It is 28 in dog years."
// console.log(dog.age); // Error: Property 'age' is private.
// console.log(dog.getAgeInDogYears()); // Error: Property 'getAgeInDogYears' is protected.`
        },
        "TypeScript's features transform classes from simple blueprints into robust, self-documenting, and safe structures for building complex applications."
      ]
    }
  ]
};