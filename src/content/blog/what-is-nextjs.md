---
title: "What is Next.js? React framework explained with examples"
seoTitle: "What Is Next.js? React Framework, SSR and App Router"
seoDescription: "Learn what Next.js is, how it differs from React, when to use SSR or static rendering, and how to build a simple App Router page."
publishedAt: "2023-10-29"
updatedAt: "2026-12-31"
summary: "A practical introduction to Next.js, how the App Router works, and when its server rendering and full-stack features make sense."
tags: ["Next.js", "React", "Frontend", "TypeScript"]
---

Next.js is a framework for building web applications with React. React gives you components and state; Next.js adds routing, server rendering, build tooling, and a way to run backend logic alongside your frontend. It is not a replacement for React — it builds on top of it.

## Next.js vs React: the difference

| React | Next.js |
| --- | --- |
| UI library | Application framework built on React |
| Components, state, rendering | Routing, rendering strategies, data access, metadata |
| Choose your own tooling and router | File-based routing and an integrated toolchain |
| Can run in many environments | Can render on a server, at build time or in the browser |

If you are building an interactive dashboard that mostly runs in the browser, React with Vite can be enough. If you also need public product pages, server-side data access and SEO-friendly routing, Next.js can reduce the amount of infrastructure you have to put together yourself.

## Build a first Next.js page

Start with the official starter (check the [current installation requirements](https://nextjs.org/docs/app/getting-started/installation) first):

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

With the App Router, a file in `app/about/page.tsx` creates the route `/about`:

```tsx
export default function AboutPage() {
  return (
    <main>
      <h1>About this project</h1>
      <p>Rendered with React and Next.js.</p>
    </main>
  );
}
```

A sibling `layout.tsx` wraps pages with shared UI. A folder named `[id]` represents a dynamic segment. See the [complete guide to file conventions](/blog/next-file-conventions) for the other special files.

## Server and Client Components

App Router pages and layouts are Server Components by default. They can read server-side data without shipping the data-access code to the browser. When a component needs browser events, state or browser APIs, mark its entry point with `"use client"`:

```tsx
"use client";
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}
```

Use that component in a server-rendered page. Keep the interactive part small rather than adding the directive to every file. Never pass server secrets or private records to Client Components.

## SSR, static rendering and client rendering

- **Static rendering:** produce reusable HTML before a request (for example during the build). Great for documentation and content that rarely changes.
- **Server-side rendering:** generate content on a server when it is needed. Useful when the result depends on the request, identity or fresh data.
- **Client-side rendering:** update the UI after the browser loads JavaScript. Useful for interactive widgets and authenticated workspaces.
- **Revalidation:** choose when reusable content should refresh rather than rebuilding the entire site.

Next.js can combine these approaches within one application. Caching depends on the current framework version and configuration; don't assume that every fetch is cached or that every page is static. Follow the [rendering documentation](https://nextjs.org/docs/app) for your version.

## Does Next.js improve SEO?

It can make good SEO easier, especially if meaningful content is present in the initial HTML. You still need descriptive titles, useful content, canonical URLs, internal links, a sitemap and correct HTTP status codes. Framework choice alone doesn't guarantee ranking.

## When should you use it?

Choose Next.js for a React application that benefits from server features, complex routing or a mix of public and authenticated pages. Choose a simpler client-side React application when the server already exists and public indexing is not important. For a mostly static site, [Astro is another useful choice](/blog/why-astro-portfolio): this portfolio itself uses it to keep client JavaScript small.

For reusable UI examples, see [Pol-UI](/projects/polui) and [TypeScript generics in React](/blog/typescript-generics-react).

Further reading: [Next.js official documentation](https://nextjs.org/docs/app), [React documentation](https://react.dev/learn), [What is React?](/blog/what-is-react).
