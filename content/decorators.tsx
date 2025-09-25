import React from 'react';
import type { Page } from '../types';
import { DecoratorsIcon } from '../components/Icons';

export const decoratorsPage: Page = {
  id: 'decorators',
  title: 'Decorators',
  icon: <DecoratorsIcon />,
  sections: [
    {
      subtitle: 'Introduction to Decorators',
      content: [
        "Decorators are a special kind of declaration that can be attached to a class, method, accessor, property, or parameter. They use the form `@expression`, where `expression` must evaluate to a function that will be called at runtime with information about the decorated declaration.",
        "Decorators are an experimental feature and are not part of the JavaScript standard yet. To use them, you must enable the `experimentalDecorators` compiler option in your `tsconfig.json`.",
        {
          language: 'json',
          code: `{
  "compilerOptions": {
    "target": "ES6",
    "experimentalDecorators": true
  }
}`
        },
        "Their primary purpose is for metaprogramming—they allow you to observe, modify, or replace definitions in a declarative way.",
      ]
    },
    {
      subtitle: 'Class Decorators',
      content: [
        "A class decorator is applied to the constructor of a class and can be used to observe, modify, or replace a class definition.",
        "It receives one argument: the constructor function of the decorated class.",
        {
          language: 'typescript',
          code: `function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Greeter {
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  greet() {
    return "Hello, " + this.greeting;
  }
}

// Due to @sealed, new properties cannot be added to Greeter or its prototype.`
        }
      ]
    },
    {
      subtitle: 'Method Decorators',
      content: [
        "A method decorator is applied to a method declaration. It can be used to observe, modify, or replace a method definition.",
        "It receives three arguments: the target (the prototype of the class), the property key (the name of the method), and the property descriptor.",
        {
          language: 'typescript',
          code: `function enumerable(value: boolean) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    descriptor.enumerable = value;
  };
}

class Person {
  constructor(private name: string) {}

  @enumerable(false)
  greet() {
    return "Hello, my name is " + this.name;
  }
}

const p = new Person("Alice");
for (const key in p) {
    console.log(key); // Will not log 'greet' because it's not enumerable
}`
        }
      ]
    },
    {
        subtitle: 'Property & Parameter Decorators',
        content: [
          "Property and Parameter decorators are primarily used for recording metadata. Their return values are ignored.",
          "Property Decorator: Applied to a property declaration. Receives two arguments: the target (prototype) and the property key.",
          "Parameter Decorator: Applied to a parameter declaration. Receives three arguments: the target (prototype), the property key, and the index of the parameter in the method's argument list.",
          {
            language: 'typescript',
            code: `// --- Property Decorator Example ---
function format(formatString: string) {
    return function (target: any, propertyKey: string) {
      // Store metadata about the format
      Reflect.defineMetadata("format", formatString, target, propertyKey);
    };
}
  
class User {
    @format("email")
    email: string;

    constructor(email: string) {
        this.email = email;
    }
}
  
// --- Parameter Decorator Example ---
function required(target: any, propertyKey: string, parameterIndex: number) {
    console.log(\`Parameter \${parameterIndex} of \${propertyKey} is required.\`);
}

class Service {
    run(@required id: string) {
        // ...
    }
}`
          },
          "Note: The `Reflect.metadata` API is a separate proposal and requires the `reflect-metadata` library."
        ]
      },
      {
        subtitle: 'Practical Use Cases (Frameworks)',
        content: [
          "Decorators provide a clean, declarative syntax that has made them central to many modern frameworks, especially for dependency injection, routing, and component configuration.",
          "**Angular:** Angular uses decorators extensively to define the structure and metadata of your application.",
          {
            language: 'typescript',
            code: `// Example of an Angular Component
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-greeter',
  template: '<h1>Hello, {{name}}!</h1>'
})
export class GreeterComponent {
  @Input() name: string;
}`
          },
          "**NestJS (Backend):** NestJS uses decorators for everything from defining API routes and controllers to managing dependencies.",
          {
            language: 'typescript',
            code: `// Example of a NestJS Controller
import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get(':id')
  findOne(@Param('id') id: string) {
    return \`This action returns user #\${id}\`;
  }
}`
          }
        ]
      }
  ]
};