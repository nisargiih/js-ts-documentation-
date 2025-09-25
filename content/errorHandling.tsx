import React from 'react';
import type { Page } from '../types';
import { ErrorHandlingIcon } from '../components/Icons';

export const errorHandlingPage: Page = {
  id: 'error-handling',
  title: 'Error Handling',
  icon: <ErrorHandlingIcon />,
  sections: [
      {
          subtitle: 'try...catch...finally',
          content: [
              "The `try...catch...finally` statement marks a block of statements to try, and specifies a response should an exception be thrown. It provides a structured way to handle errors in synchronous code.",
              [
                  "`try`: Contains the code that might throw an error.",
                  "`catch`: This block is executed if an error occurs in the `try` block. It receives an error object.",
                  "`finally`: This block is optional and always executes after `try` and `catch`, regardless of whether an error occurred. It's useful for cleanup code, like closing a file or a network connection."
              ],
              {
                  language: 'javascript',
                  code: `try {
  // Code that may throw an error
  const result = riskyOperation();
  console.log('Operation succeeded:', result);
} catch (error) {
  // Code to handle the error
  console.error('An error occurred:', error.message);
} finally {
  // This code runs no matter what
  console.log('Cleanup process finished.');
}`
              }
          ]
      },
      {
          subtitle: 'Throwing Custom Errors',
          content: [
              "You are not limited to the built-in error types in JavaScript. You can use the `throw` statement to create your own exceptions. You can throw any expression, but it's best practice to throw `Error` objects or objects that inherit from `Error`.",
              "Creating custom error types by extending the `Error` class can make your error handling more specific and meaningful.",
              {
                  language: 'javascript',
                  code: `class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function validateUser(user) {
  if (!user.name) {
    throw new ValidationError('User name is required.');
  }
  return true;
}

try {
  validateUser({ age: 30 });
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.message);
  } else {
    console.error('An unexpected error occurred:', error);
  }
}`
              }
          ]
      }
  ]
};
