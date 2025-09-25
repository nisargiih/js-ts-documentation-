import React from 'react';
import type { Page } from '../types';
import { DesignPatternsTsIcon } from '../components/Icons';

export const designPatternsTsPage: Page = {
  id: 'design-patterns-ts',
  title: 'Design Patterns in TS',
  icon: <DesignPatternsTsIcon />,
  sections: [
    {
      subtitle: 'Classic Patterns, Modern Safety',
      content: [
        "Design patterns are reusable solutions to commonly occurring problems within a given context in software design. TypeScript's static typing and object-oriented features allow you to implement these patterns in a robust and type-safe way.",
        "This page covers three fundamental patterns: Singleton, Factory, and Observer, with TypeScript-specific implementations.",
      ]
    },
    {
      subtitle: 'Singleton Pattern',
      content: [
        "The Singleton pattern ensures that a class has only one instance and provides a global point of access to it. This is useful for managing shared resources like a database connection, a logger, or a configuration manager.",
        "In TypeScript, we can enforce this using a `private static` instance and a `private` constructor.",
        {
          language: 'typescript',
          code: `class SettingsManager {
  private static instance: SettingsManager;
  private settings: Record<string, any> = {};

  // The constructor is private to prevent instantiation with 'new'
  private constructor() {
    // Load settings from a source, e.g., a file or API
    this.settings = { theme: 'dark', version: '1.0.0' };
  }

  // The static method that controls access to the singleton instance
  public static getInstance(): SettingsManager {
    if (!SettingsManager.instance) {
      SettingsManager.instance = new SettingsManager();
    }
    return SettingsManager.instance;
  }

  public getSetting(key: string): any {
    return this.settings[key];
  }
}

// Usage:
const config = SettingsManager.getInstance();
const anotherConfig = SettingsManager.getInstance();

console.log(config.getSetting('theme')); // 'dark'
console.log(config === anotherConfig); // true`
        }
      ]
    },
    {
      subtitle: 'Factory Pattern',
      content: [
        "The Factory pattern provides an interface for creating objects in a superclass, but allows subclasses to alter the type of objects that will be created. It decouples the client code from the concrete classes it needs to instantiate.",
        {
          language: 'typescript',
          code: `interface ILogger {
  log(message: string): void;
}

class ConsoleLogger implements ILogger {
  log(message: string) {
    console.log(\`[CONSOLE]: \${message}\`);
  }
}

class FileLogger implements ILogger {
  log(message: string) {
    // In a real app, you would write this to a file
    console.log(\`[FILE]: \${message}\`);
  }
}

// The Factory
class LoggerFactory {
  public createLogger(type: 'console' | 'file'): ILogger {
    if (type === 'file') {
      return new FileLogger();
    }
    // Default to console logger
    return new ConsoleLogger();
  }
}

// Usage:
const loggerFactory = new LoggerFactory();
const consoleLogger = loggerFactory.createLogger('console');
const fileLogger = loggerFactory.createLogger('file');

consoleLogger.log('This is a console message.');
fileLogger.log('This is a file message.');`
        }
      ]
    },
    {
      subtitle: 'Observer Pattern',
      content: [
        "The Observer pattern is a behavioral pattern where a subject object maintains a list of its dependents, called observers, and notifies them automatically of any state changes. This is the foundation of many event-driven systems.",
        "We can use generics to make the pattern more reusable for different types of data.",
        {
          language: 'typescript',
          code: `interface IObserver<T> {
  update(data: T): void;
}

class Subject<T> {
  private observers: IObserver<T>[] = [];

  public subscribe(observer: IObserver<T>): void {
    this.observers.push(observer);
  }

  public unsubscribe(observer: IObserver<T>): void {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  public notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

// Example: A weather station (Subject) and displays (Observers)
class WeatherStation extends Subject<number> {
  private temperature: number = 0;

  public setTemperature(temp: number) {
    this.temperature = temp;
    console.log(\`WeatherStation: New temperature is \${temp}°C\`);
    this.notify(this.temperature);
  }
}

class PhoneDisplay implements IObserver<number> {
  public update(temperature: number) {
    console.log(\`PhoneDisplay: Temperature is now \${temperature}°C\`);
  }
}

class Fan implements IObserver<number> {
    public update(temperature: number) {
        if (temperature > 25) {
            console.log('Fan: It is hot! Turning on.');
        } else {
            console.log('Fan: It is cool. Turning off.');
        }
    }
}

// Usage:
const station = new WeatherStation();
const phone = new PhoneDisplay();
const fan = new Fan();

station.subscribe(phone);
station.subscribe(fan);

station.setTemperature(28);
station.setTemperature(22);`
        }
      ]
    }
  ]
};