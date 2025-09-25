import React from 'react';
import type { Page } from '../types';
import { DependencyInjectionIcon } from '../components/Icons';

export const dependencyInjectionPage: Page = {
  id: 'dependency-injection',
  title: 'Dependency Injection',
  icon: <DependencyInjectionIcon />,
  sections: [
    {
      subtitle: 'Decoupling Your Code',
      content: [
        "Dependency Injection (DI) is a design pattern in which an object or function receives other objects or functions that it depends on. It is a form of a broader principle called Inversion of Control (IoC), which means a class should not create its own dependencies but should be given them.",
        "The primary benefit of DI is **loose coupling**. Instead of a class being tightly bound to a specific implementation of a service, it only knows about the *interface* of that service. This makes your code more modular, flexible, testable, and maintainable.",
      ]
    },
    {
      subtitle: 'Example Without DI (Tight Coupling)',
      content: [
        "In this example, the `UserService` class is directly creating an instance of `PostgresDatabase`. This is tight coupling.",
        [
          "**Hard to Test**: You cannot easily swap `PostgresDatabase` with a mock database for testing. Your tests would require a real database connection.",
          "**Inflexible**: If you want to switch to a different database (e.g., MongoDB), you have to modify the `UserService` class itself.",
        ],
        {
          language: 'typescript',
          code: `class PostgresDatabase {
  saveUser(user: { name: string }) {
    console.log(\`Saving \${user.name} to PostgreSQL...\`);
    // Database logic here
  }
}

class UserService {
  private database: PostgresDatabase;

  constructor() {
    // The problem: UserService is creating its own dependency.
    this.database = new PostgresDatabase();
  }

  createUser(name: string) {
    this.database.saveUser({ name });
  }
}`
        }
      ]
    },
    {
      subtitle: 'Example With DI (Loose Coupling)',
      content: [
        "To fix this, we introduce an interface that defines the contract for our database. The `UserService` now depends on the `IDatabase` interface, not a concrete implementation. The actual database object is 'injected' via the constructor.",
        "This is called **Constructor Injection**.",
        {
          language: 'typescript',
          code: `// 1. Define an interface (the contract)
interface IDatabase {
  saveUser(user: { name: string }): void;
}

// 2. Create concrete implementations
class PostgresDatabase implements IDatabase {
  saveUser(user: { name: string }) {
    console.log(\`Saving \${user.name} to PostgreSQL...\`);
  }
}

class MongoDatabase implements IDatabase {
  saveUser(user: { name: string }) {
    console.log(\`Saving \${user.name} to MongoDB...\`);
  }
}

// 3. The class receives its dependency via the constructor
class UserService {
  // Depends on the interface, not a concrete class
  constructor(private database: IDatabase) {}

  createUser(name: string) {
    this.database.saveUser({ name });
  }
}

// 4. At the application's entry point, we "wire up" the dependencies.
const postgres = new PostgresDatabase();
const userServiceWithPostgres = new UserService(postgres);
userServiceWithPostgres.createUser('Alice'); // Saves to PostgreSQL

const mongo = new MongoDatabase();
const userServiceWithMongo = new UserService(mongo);
userServiceWithMongo.createUser('Bob'); // Saves to MongoDB`
        },
        "Now, `UserService` is completely decoupled. It can work with any database that implements the `IDatabase` interface, making it easy to test and switch implementations."
      ]
    },
    {
      subtitle: 'DI Containers',
      content: [
        "In large applications, managing the creation and wiring of all these dependencies manually can become complex. This is where a Dependency Injection Container (or IoC Container) comes in.",
        "A DI container is a framework responsible for creating objects and injecting their dependencies. You register your services and their dependencies with the container, and then you just ask the container for an instance of a class. The container figures out how to build it and all of its dependencies.",
        "Frameworks like **Angular** and **NestJS** have powerful, built-in DI containers. For other projects, you can use libraries like **InversifyJS** or **TSyringe**."
      ]
    }
  ]
};