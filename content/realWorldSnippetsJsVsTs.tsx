import React from 'react';
import type { Page } from '../types';
import { SnippetsCompareIcon } from '../components/Icons';

export const realWorldSnippetsJsVsTsPage: Page = {
  id: 'real-world-snippets-js-vs-ts',
  title: 'Real-World Snippets',
  icon: <SnippetsCompareIcon />,
  sections: [
    {
      subtitle: 'Example 1: React Component',
      content: [
        "Let's look at how the differences between JavaScript and TypeScript play out in more realistic, day-to-day code. These side-by-side examples for a React component and an Express route handler demonstrate the immediate, practical benefits of type safety.",
        "Notice how the TypeScript version prevents passing the wrong prop types and provides better type inference for the `useState` hook, making the component's interface and state clear and safe.",
        {
          language: 'jsx',
          code: `// --- JavaScript (.jsx) ---
import React, { useState } from 'react';

// We don't know what props are expected without reading the code.
// 'id' is a number, but we could accidentally pass a string.
const UserProfile = ({ name, id, onUpdate }) => {
  const [user, setUser] = useState({ name, lastLogin: null });
  
  const handleLogin = () => {
    setUser({ ...user, lastLogin: new Date() });
    onUpdate(id);
  };
  
  return (
    <div>
      <h2>{user.name}</h2>
      <button onClick={handleLogin}>Log In</button>
    </div>
  );
};`
        },
        {
          language: 'tsx',
          code: `// --- TypeScript (.tsx) ---
import React, { useState } from 'react';

// The component's "API" is clearly defined.
interface UserProfileProps {
  name: string;
  id: number;
  onUpdate: (id: number) => void;
}

interface UserState {
  name: string;
  lastLogin: Date | null;
}

const UserProfile: React.FC<UserProfileProps> = ({ name, id, onUpdate }) => {
  // State is now strongly typed.
  const [user, setUser] = useState<UserState>({ name, lastLogin: null });

  const handleLogin = () => {
    setUser({ ...user, lastLogin: new Date() });
    onUpdate(id);
    // onUpdate("123"); // Error: Argument of type 'string' is not assignable to 'number'.
  };

  return (
    <div>
      <h2>{user.name}</h2>
      {user.lastLogin && <p>Last login: {user.lastLogin.toLocaleTimeString()}</p>}
    </div>
  );
};`
        }
      ]
    },
    {
      subtitle: 'Example 2: Express Route Handler',
      content: [
        "In the backend example, TypeScript ensures the request body has the correct shape before we attempt to process it. It prevents runtime errors from invalid data and makes the API contract explicit.",
        {
          language: 'javascript',
          code: `// --- JavaScript (.js) ---
const express = require('express');
const router = express.Router();

// What is the expected shape of req.body?
// We have to guess or look at documentation.
router.post('/products', (req, res) => {
  const { productName, price, inStock } = req.body;
  
  // What if 'productName' is missing? This code will crash.
  // What if 'price' is a string "29.99"? The '>' comparison might work, but it's risky.
  if (productName.length < 3 || price < 0) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  // Save to database...
  res.status(201).json({ success: true, productName });
});`
        },
        {
          language: 'typescript',
          code: `// --- TypeScript (.ts) ---
import express, { Request, Response } from 'express';
const router = express.Router();

// The expected request body is explicitly defined.
interface ProductPayload {
  productName: string;
  price: number;
  inStock?: boolean;
}

// The 'Request' generic types the request body.
router.post('/products', (req: Request<{}, {}, ProductPayload>, res: Response) => {
  const { productName, price } = req.body;
  
  // TypeScript guarantees 'productName' is a string and 'price' is a number.
  // No need for extra type checks.
  if (productName.length < 3 || price < 0) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  // Save to database...
  res.status(201).json({ success: true, productName });
});`
        }
      ]
    }
  ]
};