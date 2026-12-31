---
title: "What is Vue.js? A practical introduction to Vue 3"
seoTitle: "What Is Vue.js? Vue 3 Components and Examples"
seoDescription: "Understand Vue.js, Vue 3's Composition API, reactive state, components and templates with a practical example and framework comparison."
publishedAt: "2023-10-28"
updatedAt: "2026-12-31"
summary: "Learn how Vue 3 organizes reactive UI code and when its approachable component model makes sense."
tags: ["Vue", "Frontend", "TypeScript"]
---

Vue.js is a progressive JavaScript framework for building user interfaces. You can use it for a small interactive component or for an entire application. Vue provides declarative templates, reactive state and reusable components that keep the interface in sync with application data.

## Vue 3 and single-file components

A Vue single-file component uses a `.vue` file to organize a template, application logic and optional styles. Vue supports both the Options API and the Composition API. The following example uses Vue 3's Composition API and `<script setup>`:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

const query = ref('');
const languages = ['JavaScript', 'TypeScript', 'CSS'];
const results = computed(() =>
  languages.filter(name =>
    name.toLowerCase().includes(query.value.toLowerCase())
  )
);
</script>

<template>
  <label>
    Search
    <input v-model="query" />
  </label>
  <ul>
    <li v-for="name in results" :key="name">{{ name }}</li>
  </ul>
</template>
```

The input and `query` are linked by `v-model`. Vue tracks reactive dependencies, so the derived list updates whenever the query changes. In script code, a ref's value is accessed through `.value`; in templates, Vue unwraps top-level refs for convenience.

## Directives and component boundaries

- `v-if` conditionally renders a section.
- `v-for` iterates through items; use stable keys to identify list elements.
- `v-bind` (shorthand `:`) binds a value to an attribute or prop.
- `v-on` (shorthand `@`) listens for an event.

Props pass input from parent components. Emitted events communicate actions back to the parent. Composables extract stateful logic into reusable functions; they are useful when several views need the same data or behavior.

## How to get started

Use Vue's official project scaffolding:

```bash
npm create vue@latest
```

Follow the prompts, enter the new folder, install dependencies and run the development script. The [official quick start](https://vuejs.org/guide/quick-start.html) explains tooling requirements.

Vue Router provides navigation for multi-view applications, while Pinia is an option for shared application state. Nuxt adds application-level features such as server rendering, routing conventions and data fetching.

## When to choose Vue

Vue is attractive if you like templates, gradual adoption and a concise reactive programming model. React can suit teams that prefer JSX and a broad library ecosystem; Angular offers a fuller prescribed architecture. With any of them, good component boundaries, accessible UI and reliable data handling matter more than the framework name.

For other approaches, read [What is React?](/blog/what-is-react), [What is Angular?](/blog/what-is-angular), and [component composition patterns](/blog/component-composition-patterns).

Official references: [Vue introduction](https://vuejs.org/guide/introduction.html), [Vue reactivity fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html).
