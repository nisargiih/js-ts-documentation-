import React from 'react';
import type { Page } from '../types';
import { NodeJsIcon } from '../components/Icons';

export const tsWithNodePage: Page = {
  id: 'ts-with-node',
  title: 'TS with Node.js & Express',
  icon: <NodeJsIcon />,
  sections: [
    {
      subtitle: 'Setting Up a TypeScript Backend',
      content: [
        "Using TypeScript for your Node.js backend brings the benefits of type safety to your server-side code, which is especially valuable for building robust and maintainable APIs.",
        "To get started, initialize a Node project and add TypeScript and the necessary type definitions for Node.",
        {
          language: 'bash',
          code: `npm init -y
npm install typescript @types/node --save-dev`
        },
        "Next, create a `tsconfig.json` file (`npx tsc --init`). A good configuration for a Node.js project looks like this:",
        {
          language: 'json',
          code: `{
  "compilerOptions": {
    "module": "commonjs",
    "esModuleInterop": true,
    "target": "es6",
    "moduleResolution": "node",
    "sourceMap": true,
    "outDir": "dist",
    "rootDir": "src",
    "strict": true
  }
}`
        },
        "For a better development experience, you can use `ts-node-dev` or `nodemon` with `ts-node` to automatically recompile and restart your server when you make changes."
      ]
    },
    {
      subtitle: 'Building a Typed Express Server',
      content: [
        "Express is a minimal and flexible Node.js web application framework. To use it with TypeScript, you need to install it along with its type definitions.",
        {
          language: 'bash',
          code: `npm install express
npm install @types/express --save-dev`
        },
        "Now you can create a fully-typed Express server. TypeScript can infer the types for the `req` (request) and `res` (response) objects, but you can also explicitly type them for clarity.",
        {
          language: 'typescript',
          code: `// file: src/index.ts
import express, { Request, Response, NextFunction } from 'express';

const app = express();
const port = 3000;

app.use(express.json());

interface User {
    id: number;
    name: string;
}

// Example route with typed request body and response
app.post('/api/users', (req: Request<{}, {}, User>, res: Response) => {
    const newUser = req.body;
    console.log('Received new user:', newUser.name);
    // In a real app, you would save this to a database
    res.status(201).json({ success: true, user: newUser });
});

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Typed Express!');
});

app.listen(port, () => {
  console.log(\`Server is running at http://localhost:\${port}\`);
});`
        }
      ]
    },
    {
      subtitle: 'Beyond Express: NestJS',
      content: [
        "While Express is great, if you are starting a new, complex backend project, you should consider a framework that is built with TypeScript at its core. **NestJS** is a powerful, opinionated framework for building efficient, reliable, and scalable server-side applications.",
        "It uses modern JavaScript, is built with and fully supports TypeScript, and combines elements of Object-Oriented Programming, Functional Programming, and Functional Reactive Programming.",
        "NestJS provides a level of structure and architecture out-of-the-box that is often missing in a standard Express setup, making it an excellent choice for enterprise-level applications."
      ]
    }
  ]
};