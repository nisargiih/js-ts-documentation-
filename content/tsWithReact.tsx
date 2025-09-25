import React from 'react';
import type { Page } from '../types';
import { ReactIcon } from '../components/Icons';

export const tsWithReactPage: Page = {
  id: 'ts-with-react',
  title: 'TS with React & Next.js',
  icon: <ReactIcon />,
  sections: [
    {
      subtitle: 'Getting Started',
      content: [
        "Using TypeScript with React is the modern standard for building robust frontend applications. It provides excellent type safety for components, props, and state. The easiest way to start a new project is with Create React App's TypeScript template.",
        {
          language: 'bash',
          code: `npx create-react-app my-ts-app --template typescript`
        },
        "This command sets up a complete React project with TypeScript configured, including a `tsconfig.json` and type definitions for React (`@types/react`)."
      ]
    },
    {
      subtitle: 'Typing Components & Props',
      content: [
        "For functional components, you can use the `React.FC` (Functional Component) type. You define the shape of your component's props using an `interface` or `type` alias.",
        {
          language: 'typescript',
          code: `import React from 'react';

// Define the shape of the props
interface GreeterProps {
  name: string;
  messageCount?: number; // Optional prop
}

const Greeter: React.FC<GreeterProps> = ({ name, messageCount = 0 }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You have {messageCount} new messages.</p>
    </div>
  );
};

// In another component:
// <Greeter name="Alice" />
// <Greeter name="Bob" messageCount={10} />
// <Greeter name={123} /> // Error: Type 'number' is not assignable to type 'string'.`
        },
        "`React.FC` also provides type-checking for children and other component properties, though some developers prefer to type props directly on the function for simplicity: `const Greeter = ({ name }: GreeterProps) => { ... }`."
      ]
    },
    {
      subtitle: 'Typing Hooks',
      content: [
        "TypeScript's type inference works wonderfully with React hooks like `useState` and `useEffect`.",
        "For `useState`, TypeScript will infer the type from the initial value. If the initial value is `null` or the state can be one of several types, you can provide an explicit type.",
        {
          language: 'typescript',
          code: `import React, { useState, useRef, useEffect } from 'react';

interface User {
  name: string;
  id: number;
}

function UserProfile() {
  // Inferred as 'string'
  const [name, setName] = useState('Guest');

  // Explicitly typed to be User or null
  const [user, setUser] = useState<User | null>(null);
  
  // Typing refs
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Fetches user data and sets it
    // setUser({ name: 'Alice', id: 1 });
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} type="text" />;
}`
        }
      ]
    },
    {
      subtitle: 'Typing Events',
      content: [
        "React provides its own synthetic event types that you should use. This ensures your event handlers are fully typed.",
        "You can import common event types like `React.MouseEvent`, `React.ChangeEvent`, and `React.FormEvent`.",
        {
          language: 'typescript',
          code: `function MyForm() {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value); // Autocompletes 'value'
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // event.preventDefault();
    console.log('Button clicked!');
  };

  return (
    <form>
      <input type="text" onChange={handleInputChange} />
      <button onClick={handleClick}>Click Me</button>
    </form>
  );
}`
        }
      ]
    },
    {
      subtitle: 'Integration with Next.js',
      content: [
        "Next.js has first-class support for TypeScript. When you create a Next.js app (`npx create-next-app`), it will automatically detect if you're using TypeScript and configure everything for you.",
        "A key area where types are beneficial is in data fetching functions like `getStaticProps` and `getServerSideProps`. You can use the built-in types `GetStaticProps` and `GetServerSideProps` to type the props for your pages.",
        {
          language: 'typescript',
          code: `import { GetServerSideProps } from 'next';

interface Post {
  id: number;
  title: string;
}

// Type the props that the page component will receive
interface PageProps {
  post: Post;
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  const res = await fetch(\`https://api.example.com/posts/\${context.params.id}\`);
  const post: Post = await res.json();

  return {
    props: {
      post,
    },
  };
};

// The 'post' prop is now fully typed
const PostPage: React.FC<PageProps> = ({ post }) => {
  return <h1>{post.title}</h1>;
};

export default PostPage;`
        }
      ]
    }
  ]
};