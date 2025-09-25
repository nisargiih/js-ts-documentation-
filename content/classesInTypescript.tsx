import React from 'react';
import type { Page } from '../types';
import { ClassesIcon } from '../components/Icons';

export const classesInTypescriptPage: Page = {
  id: 'classes-in-typescript',
  title: 'Classes in TypeScript',
  icon: <ClassesIcon />,
  sections: [
    {
      subtitle: 'Basic Class Definition',
      content: [
        "Classes, introduced in ES6, are a core part of object-oriented programming in JavaScript. TypeScript builds upon this by adding types and visibility modifiers, allowing you to create robust and well-structured classes.",
        "A class is a blueprint for creating objects. It encapsulates data (properties) and behavior (methods).",
        {
          language: 'typescript',
          code: `class Person {
  // Properties must be typed
  name: string;
  age: number;

  // The constructor is a special method for creating and initializing an object
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // A method
  greet(): string {
    return \`Hello, my name is \${this.name} and I am \${this.age} years old.\`;
  }
}

const alice = new Person('Alice', 30);
console.log(alice.greet());`
        }
      ]
    },
    {
      subtitle: 'Access Modifiers',
      content: [
        "TypeScript provides access modifiers that control the visibility of class members (properties and methods).",
        [
            "`public`: (Default) The member can be accessed from anywhere.",
            "`private`: The member can only be accessed from within the class it is declared in.",
            "`protected`: The member can be accessed from within its declaring class and by any subclasses.",
        ],
        {
          language: 'typescript',
          code: `class Animal {
  public name: string;
  private age: number;
  protected species: string;

  constructor(name: string, age: number, species: string) {
    this.name = name;
    this.age = age;
    this.species = species;
  }

  public getDetails() {
    return \`This is a \${this.species}, aged \${this.age}.\`; // Can access private/protected here
  }
}

const leo = new Animal('Leo', 5, 'Lion');
console.log(leo.name); // OK - public
// console.log(leo.age); // Error - private
// console.log(leo.species); // Error - protected`
        },
        "TypeScript also provides a shorthand for declaring and initializing properties directly in the constructor. The code below is equivalent to the `Animal` class above.",
        {
            language: 'typescript',
            code: `class AnimalShorthand {
  constructor(
    public name: string,
    private age: number,
    protected species: string
  ) {}
}`
        }
      ]
    },
    {
      subtitle: 'Inheritance',
      content: [
        "Inheritance allows a class (subclass) to inherit properties and methods from another class (superclass). This is a cornerstone of code reuse in OOP. You use the `extends` keyword to create a subclass.",
        "The `super` keyword is used to call the constructor or methods of the parent class.",
        {
          language: 'typescript',
          code: `class Dog extends Animal {
  constructor(name: string, age: number) {
    // Call the parent constructor with super()
    super(name, age, 'Dog');
  }

  bark() {
    console.log('Woof! Woof!');
  }

  // Overriding a method
  public getDetails() {
    // Call the parent method with super
    const parentDetails = super.getDetails();
    return \`\${parentDetails} Its name is \${this.name}.\`;
  }
}

const buddy = new Dog('Buddy', 3);
buddy.bark();
console.log(buddy.getDetails()); // Accesses protected 'species' via parent method
// console.log(buddy.species); // Error - still protected`
        }
      ]
    },
    {
        subtitle: 'Abstract Classes',
        content: [
            "An abstract class is a base class from which other classes may be derived. They cannot be instantiated directly. They are used to define an interface or a common structure that multiple subclasses can share.",
            "Abstract classes can contain abstract methods, which are declared but do not contain an implementation. Derived classes must implement these methods.",
            {
                language: 'typescript',
                code: `abstract class Logger {
  // An abstract method must be implemented by subclasses
  abstract log(message: string): void;

  // A regular method with implementation
  printDate() {
    console.log(new Date().toLocaleDateString());
  }
}

class ConsoleLogger extends Logger {
  log(message: string) {
    console.log(\`LOG: \${message}\`);
  }
}

// const myLogger = new Logger(); // Error: Cannot create an instance of an abstract class.
const myLogger = new ConsoleLogger();
myLogger.log('App started');
myLogger.printDate();`
            }
        ]
    },
    {
        subtitle: 'Implementing Interfaces',
        content: [
            "A class can declare that it adheres to the contract of an interface using the `implements` keyword. This ensures the class has all the properties and methods defined by the interface.",
            "A class can implement multiple interfaces, but it can only extend one class. This makes interfaces a flexible way to compose behaviors.",
            {
                language: 'typescript',
                code: `interface Printable {
  print(): void;
}

interface Serializable {
  serialize(): string;
}

class Report implements Printable, Serializable {
  constructor(public content: string) {}

  print() {
    console.log(this.content);
  }

  serialize() {
    return JSON.stringify({ content: this.content });
  }
}

const myReport = new Report('This is an important report.');
myReport.print();
console.log(myReport.serialize());`
            },
            "Use `extends` when you want to inherit implementation and create a parent-child relationship ('is-a' relationship). Use `implements` when you want to enforce a shape or contract on a class ('can-do' relationship)."
        ]
    }
  ]
};