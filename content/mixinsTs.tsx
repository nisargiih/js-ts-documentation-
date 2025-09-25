import React from 'react';
import type { Page } from '../types';
import { MixinsIcon } from '../components/Icons';

export const mixinsTsPage: Page = {
  id: 'mixins-ts',
  title: 'Mixins in TS',
  icon: <MixinsIcon />,
  sections: [
    {
      subtitle: 'Composing Behaviors',
      content: [
        "In object-oriented programming, a mixin is a class that contains methods for use by other classes without having to be the parent class of those other classes. TypeScript (like JavaScript) does not support multiple inheritance, so mixins provide an alternative way to compose behaviors from multiple sources onto a single class.",
        "The idea is to create small, reusable classes (mixins) that provide specific functionality, and then apply them to a base class.",
      ]
    },
    {
      subtitle: 'The Mixin Pattern in TypeScript',
      content: [
        "The official TypeScript documentation outlines a standard pattern for implementing mixins. It involves a helper function that takes a base class and a set of mixin classes, and dynamically merges their properties and methods.",
        "Let's break down the pattern with a concrete example. We want to create a `SmartObject` that has both `Timestamped` (knows when it was created) and `Activatable` (can be toggled on/off) behaviors.",
        {
          language: 'typescript',
          code: `// 1. Define the base class and the mixin classes
class Base {
  id = Math.random();
}

class Timestamped {
  timestamp = new Date();
}

class Activatable {
  isActive = false;
  activate() { this.isActive = true; }
  deactivate() { this.isActive = false; }
}

// 2. Create the "mixed-in" class
// We use an interface to represent the final shape of the class
interface SmartObject extends Base, Timestamped, Activatable {}

// We apply the mixins to the base class
class SmartObject extends Base {
  constructor() {
    super();
  }
}
applyMixins(SmartObject, [Timestamped, Activatable]);


// 3. The helper function that performs the magic
// This is boilerplate code you would have in a utility file
function applyMixins(derivedCtor: any, constructors: any[]) {
  constructors.forEach((baseCtor) => {
    Object.getOwnPropertyNames(baseCtor.prototype).forEach((name) => {
      Object.defineProperty(
        derivedCtor.prototype,
        name,
        Object.getOwnPropertyDescriptor(baseCtor.prototype, name) ||
          Object.create(null)
      );
    });
  });
}

// 4. Usage
const smartObj = new SmartObject();
console.log(smartObj.id);
console.log(smartObj.timestamp);
console.log(smartObj.isActive); // false
smartObj.activate();
console.log(smartObj.isActive); // true
`
        },
        "The `applyMixins` helper iterates through the prototypes of the mixin classes (`Timestamped`, `Activatable`) and copies their properties and methods onto the prototype of the target class (`SmartObject`). The interface `SmartObject extends ...` is crucial for telling the TypeScript compiler about the final shape of the class, providing full type safety."
      ]
    }
  ]
};