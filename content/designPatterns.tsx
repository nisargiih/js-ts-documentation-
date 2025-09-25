import React from 'react';
import type { Page } from '../types';
import { BlueprintIcon } from '../components/Icons';

export const designPatternsPage: Page = {
  id: 'design-patterns',
  title: 'Design Patterns',
  icon: <BlueprintIcon />,
  sections: [
      {
          subtitle: 'Module / Revealing Module Pattern',
          content: [
              "The Module Pattern is a way to create private and public members (variables and functions) in JavaScript before the official introduction of classes and modules. It uses closures to encapsulate state.",
              "The Revealing Module Pattern is a variation where you define all members privately and then return an object literal that 'reveals' only the members you wish to make public.",
              {
                  language: 'javascript',
                  code: `const counterModule = (function() {
  let privateCounter = 0;

  function privateChangeBy(val) {
    privateCounter += val;
  }

  // Public API revealed here
  return {
    increment: function() {
      privateChangeBy(1);
    },
    decrement: function() {
      privateChangeBy(-1);
    },
    value: function() {
      return privateCounter;
    }
  };
})();

counterModule.increment();
console.log(counterModule.value()); // 1
// console.log(counterModule.privateCounter); // undefined`
              }
          ]
      },
      {
          subtitle: 'Singleton & Factory Patterns',
          content: [
              "Singleton: A pattern that ensures a class has only one instance and provides a global point of access to it. Useful for things like a database connection or a logging service.",
              "Factory: A pattern used for creating objects without specifying the exact class of object that will be created. It provides an interface for creating objects in a superclass, but lets subclasses alter the type of objects that will be created.",
              {
                  language: 'javascript',
                  code: `// Singleton Example
const Singleton = (function() {
  let instance;
  function createInstance() {
    return { name: 'I am the instance' };
  }
  return {
    getInstance: function() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    }
  };
})();

const instanceA = Singleton.getInstance();
const instanceB = Singleton.getInstance();
console.log(instanceA === instanceB); // true

// Factory Example
class Dog { sound = 'woof'; }
class Cat { sound = 'meow'; }

class AnimalFactory {
  createAnimal(type) {
    if (type === 'dog') return new Dog();
    if (type === 'cat') return new Cat();
  }
}

const factory = new AnimalFactory();
const myPet = factory.createAnimal('dog');
console.log(myPet.sound); // 'woof'`
              }
          ]
      },
      {
          subtitle: 'Observer Pattern',
          content: [
              "The Observer Pattern is a design pattern where an object, named the subject, maintains a list of its dependents, called observers, and notifies them automatically of any state changes, usually by calling one of their methods.",
              "This is commonly used for event handling systems. It promotes loose coupling between the subject and its observers.",
              {
                  language: 'javascript',
                  code: `class Subject {
  constructor() {
    this.observers = [];
  }
  subscribe(observer) {
    this.observers.push(observer);
  }
  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class Observer {
  update(data) {
    console.log('Observer received data:', data);
  }
}

const subject = new Subject();
const observer1 = new Observer();
const observer2 = new Observer();

subject.subscribe(observer1);
subject.subscribe(observer2);

subject.notify('Hello Observers!'); // Both observers will log the message.`
              }
          ]
      }
  ]
};
