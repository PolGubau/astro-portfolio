---
title: "Next.js App Router file conventions: pages, layouts and route handlers"
seoTitle: "Next.js App Router File Conventions (with Examples)"
seoDescription: "Learn how page.tsx, layout.tsx, loading.tsx, error.tsx, route.ts and dynamic segments work in the Next.js App Router."
publishedAt: "2023-10-29"
updatedAt: "2026-12-31"
summary: "A practical reference for structuring an App Router project and choosing the right special file."
tags: ["Next.js", "React", "TypeScript"]
---

The Next.js App Router uses folders to describe URL segments and a set of special files to define what happens at each segment. Not every file in the application becomes a public route.

## A small example

```text
app/
  layout.tsx
  page.tsx
  about/
    page.tsx
  projects/
    layout.tsx
    page.tsx
    [id]/
      page.tsx
      loading.tsx
      not-found.tsx
  api/
    health/
      route.ts
```

This structure exposes the home page, about page, project list, dynamic project detail and an API handler. The root layout provides shared page structure; a nested project layout can provide navigation for that section.

## Special files

| File | Purpose |
| --- | --- |
| page.tsx | Public UI for a route |
| layout.tsx | Shared UI around a section |
| loading.tsx | Loading fallback while a segment is rendered |
| error.tsx | Error boundary UI |
| not-found.tsx | UI for a missing resource |
| route.ts | HTTP route handler |
| template.tsx | Layout-like UI that receives a new instance on navigation |

Use a page for a human-facing interface and a route handler for an HTTP endpoint. Don't define both at the same route segment.

```ts
// app/api/health/route.ts
export function GET() {
  return Response.json({ status: "ok" });
}
```

## Dynamic segments and organizational folders

A folder called `[id]` captures one variable path segment. A catch-all segment `[...slug]` captures multiple segments. Parenthesized route groups organize the code without adding their name to the URL.

Keep reusable components next to the relevant feature or in a shared component directory. Avoid placing database credentials or private business logic in a client entry point.

## A reliable workflow

1. Decide the URLs that users and search engines actually need.
2. Build the route's page and shared layout.
3. Add loading and error states appropriate to the data.
4. Return a real not-found response for nonexistent records.
5. Provide route-specific metadata on public pages.

The Pages Router still exists for existing projects; the special files above are App Router conventions. Refer to your version's [official project structure documentation](https://nextjs.org/docs/app/getting-started/project-structure) before copying patterns from older tutorials.

See also [What is Next.js?](/blog/what-is-nextjs) and [component composition patterns](/blog/component-composition-patterns).
