import React from 'react';
import type { Page } from '../types';
import { StateManagementIcon } from '../components/Icons';

export const typedStateManagementPage: Page = {
  id: 'typed-state-management',
  title: 'Typed State Management',
  icon: <StateManagementIcon />,
  sections: [
    {
      subtitle: 'Why Type Your Global State?',
      content: [
        "For complex applications, a global state management library helps you manage data that needs to be accessed by many components. Applying TypeScript here is critical for maintainability.",
        "A typed state provides:",
        [
          "**Predictability**: You know the exact shape of your state at all times.",
          "**Autocompletion**: Get suggestions for state properties and action payloads in your editor.",
          "**Refactor Confidence**: If you change the shape of your state, TypeScript will tell you exactly where in your code you need to make updates.",
          "**Fewer Bugs**: Prevents common errors like typos in property names or providing the wrong type of data in an action.",
        ],
        "Let's look at how to achieve this with two popular libraries: Redux Toolkit and Zustand."
      ]
    },
    {
      subtitle: 'Redux with Redux Toolkit',
      content: [
        "**Redux Toolkit (RTK)** is the official, recommended way to write Redux logic. It's designed from the ground up to work well with TypeScript and removes much of the boilerplate associated with traditional Redux.",
        "You define your state shape and 'slices' of your state, which include the reducers and actions.",
        {
          language: 'typescript',
          code: `// file: features/counter/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the shape of this slice's state
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // TypeScript infers the state type
    increment: (state) => {
      state.value += 1;
    },
    // Use PayloadAction to type the action's payload
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;`
        },
        "RTK's `createSlice` function automatically infers types for your state in the reducers and generates typed action creators. This provides an excellent, type-safe development experience."
      ]
    },
    {
      subtitle: 'A Simpler Approach: Zustand',
      content: [
        "**Zustand** is a small, fast, and scalable state-management solution that is known for its simplicity. It uses hooks and is very easy to set up with TypeScript.",
        "You define your store's state and actions in a single `create` call. You provide an interface to describe the shape of your store.",
        {
          language: 'typescript',
          code: `import { create } from 'zustand';

// 1. Define the interface for your store
interface BearState {
  bears: number;
  increasePopulation: () => void;
  removeAllBears: () => void;
}

// 2. Create the store
export const useBearStore = create<BearState>((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}));

// 3. Use the hook in your component
function BearCounter() {
  // Types are inferred automatically from the store
  const bears = useBearStore((state) => state.bears);
  const increase = useBearStore((state) => state.increasePopulation);

  return (
    <div>
      <span>{bears} bears</span>
      <button onClick={increase}>Add a bear</button>
    </div>
  );
}`
        },
        "Both Redux Toolkit and Zustand offer excellent TypeScript support, allowing you to choose the library that best fits your project's complexity while maintaining full type safety."
      ]
    }
  ]
};