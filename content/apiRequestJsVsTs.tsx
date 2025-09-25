import React from 'react';
import type { Page } from '../types';
import { ApiCompareIcon } from '../components/Icons';

export const apiRequestJsVsTsPage: Page = {
  id: 'api-request-js-vs-ts',
  title: 'API Requests: JS vs. TS',
  icon: <ApiCompareIcon />,
  sections: [
    {
      subtitle: 'Ensuring Data Integrity',
      content: [
        "Making API requests is a daily task in web development. The difference between JS and TS becomes stark when handling the data you send and receive. TypeScript enforces a contract between your frontend and the API, ensuring data integrity.",
      ]
    },
    {
      subtitle: 'API Request in JavaScript',
      content: [
        "In JavaScript, you construct your request body and handle the response based on documentation or assumptions. There is no built-in mechanism to prevent you from sending a malformed request or to verify the response matches your expectations. This can lead to subtle bugs that are hard to track.",
        {
          language: 'javascript',
          code: `async function createUser(userData) {
  try {
    const response = await fetch('https://api.example.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // What if 'email' is misspelled as 'emial'?
      // The API might reject it, or save a user without an email.
      body: JSON.stringify(userData) 
    });
    
    const result = await response.json();
    
    // We assume the result has an 'id' and 'createdAt'.
    // If the API changes, this could break.
    console.log(\`User created with ID: \${result.id} on \${result.createdAt}\`);
    
  } catch (error) {
    console.error("Failed to create user:", error);
  }
}

createUser({ name: 'John Doe', emial: 'john.doe@email.com' });`
        }
      ]
    },
    {
      subtitle: 'Type-Safe API Request in TypeScript',
      content: [
        "With TypeScript, we define interfaces for both the data we send (`UserPayload`) and the data we expect to receive (`UserResponse`). This immediately catches errors in our request body and provides full autocompletion and type safety when handling the response.",
        {
          language: 'typescript',
          code: `interface UserPayload {
  name: string;
  email: string;
}

interface UserResponse {
  id: string;
  name: string;
  createdAt: string; // ISO date string
}

async function createUser(userData: UserPayload): Promise<UserResponse> {
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // The userData object is guaranteed to have the correct shape
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    throw new Error('API Error');
  }
  
  const result: UserResponse = await response.json();
  
  // All properties are known and typed.
  // result.createAt; // <- Compile-time error for typo
  console.log(\`User created with ID: \${result.id} on \${new Date(result.createdAt).toLocaleDateString()}\`);
  
  return result;
}

// createUser({ name: 'John Doe', emial: 'john.doe@email.com' });
// ^^^ ERROR: Object literal may only specify known properties, and 'emial' does not exist in type 'UserPayload'. Did you mean 'email'?
`
        },
        "By defining these contracts, TypeScript acts as a safety net, ensuring your application's communication with the API is consistent and correct."
      ]
    }
  ]
};