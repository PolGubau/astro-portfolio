---
title: "What is Angular? Components, signals and TypeScript explained"
seoTitle: "What Is Angular? Framework, Signals and Examples"
seoDescription: "Learn what Angular is, how components, templates, signals and dependency injection work, and how Angular compares with React and Vue."
publishedAt: "2023-10-28"
updatedAt: "2026-12-31"
summary: "An introduction to Angular for developers choosing a frontend framework, with a modern standalone component example."
tags: ["Angular", "Frontend", "TypeScript"]
---

Angular is a TypeScript-first framework for building web applications. It provides a component model, templating, dependency injection, routing, forms and tools for organizing a complete application. Unlike React, which is primarily a UI library, Angular provides more of the application architecture out of the box.

## How Angular works

An Angular application is a tree of components. A component defines its behavior in a TypeScript class and its interface in a template. Services hold reusable application logic and can be injected into components. Routing maps URLs to views, and forms provide approaches for managing input and validation.

Modern Angular applications can use standalone components instead of requiring a module for each component. This makes the dependencies of a component explicit.

## A small Angular component

The following example uses a signal to hold a count and a computed signal to derive its doubled value:

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: `
    <h2>Counter</h2>
    <p>Count: {{ count() }}</p>
    <p>Double: {{ double() }}</p>
    <button (click)="increment()">Add one</button>
  `,
})
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);

  increment() {
    this.count.update(value => value + 1);
  }
}
```

The template reads the count and handles the button event. A signal records reactive state; a computed value derives information from that state. You don't need to manually update the doubled number after every click.

## Starting a project

Use the Angular CLI to scaffold a new application:

```bash
npx @angular/cli@latest new my-app
cd my-app
npm start
```

Consult [Angular's installation guide](https://angular.dev/installation) for the supported Node.js versions and configuration options. The CLI provides a consistent structure for creating components, services and routes.

## Angular vs React vs Vue

| Angular | React | Vue |
| --- | --- | --- |
| Full application framework | UI library | Progressive UI framework |
| TypeScript-first | JavaScript or TypeScript | JavaScript or TypeScript |
| Templates with bindings | JSX | Single-file components and templates |
| Built-in architecture and dependency injection | Flexible choice of libraries | Composable APIs with official ecosystem tools |

Angular can be a strong fit for larger teams that value a shared architecture, explicit service boundaries and built-in conventions. It has a learning curve: the framework introduces concepts beyond components, and projects need to manage their state and dependencies thoughtfully.

React and Vue can also scale to large applications. Consider the team's familiarity, the existing codebase, the routing and rendering needs, and how much architecture you want the framework to prescribe.

## Is Angular good for SEO?

An Angular application can render public content on the server or prerender it when appropriate. For public pages, provide meaningful first-response HTML, semantic headings, descriptive metadata and links. An authenticated admin dashboard does not usually need to be indexed.

The best choice is the one that matches the actual product. Explore [Angular's component guide](https://angular.dev/guide/components) and [signals guide](https://angular.dev/guide/signals). For a comparison with other ecosystems, read [What is React?](/blog/what-is-react), [What is Vue?](/blog/what-is-vue) and [What is Next.js?](/blog/what-is-nextjs).
