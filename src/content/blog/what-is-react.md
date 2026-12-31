---
title: "What is React? Components, state and hooks explained"
seoTitle: "What Is React? Components, State and Hooks"
seoDescription: "Learn how React builds interfaces with components, props and state, with a working example and a comparison with Next.js."
publishedAt: "2023-10-28"
updatedAt: "2026-12-31"
summary: "A concise guide to React's component model, state and declarative rendering."
tags: ["React", "Frontend", "TypeScript"]
---

React is a JavaScript library for building user interfaces from reusable components. Instead of manually updating each DOM element after an action, you describe how the interface should look for a given state. React handles the rendering updates.

## Components, props and state

A component is normally a function that returns JSX, an HTML-like syntax used to describe UI. Props are inputs from a parent; state is information that changes during interaction.

```tsx
import { useState } from "react";

function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {label}: {count}
    </button>
  );
}
```

This counter has one prop and one state value. Calling the state setter schedules an update. React components should render from their inputs without mutating state directly.

## How to organize a React application

Start with the visible interface and split it into pieces that have clear responsibilities. Keep state near the components that need it. Move shared state to a common parent when several components must agree, and derive values instead of storing redundant copies.

Hooks such as `useState` and `useEffect` let components use state and synchronize with external systems. An effect is not needed just to calculate a filtered list or format a number.

React itself does not prescribe a router, database or API. A project can use tooling such as Vite for a client application, or [Next.js](/blog/what-is-nextjs) when it also needs integrated routing and server features.

## Where to go next

Practice by building a small searchable list with a component for each item. Then add keyboard-friendly controls, a loading state and an empty state. For larger reusable components, explore [generics in React](/blog/typescript-generics-react), [composition patterns](/blog/component-composition-patterns) and the [Pol-UI project](/projects/polui).

Read the official [React learning guide](https://react.dev/learn) for more examples.
