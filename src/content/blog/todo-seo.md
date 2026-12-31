---
title: "SEO for a React todo app: indexable public pages and private data"
seoTitle: "React App SEO: Lessons from a Todo App"
seoDescription: "Make the public parts of a React application crawlable while keeping private todo data protected. Learn metadata, canonical URLs and status codes."
publishedAt: "2023-10-27"
updatedAt: "2026-12-31"
summary: "Separate public marketing and help content from private application views so search engines find the right pages."
tags: ["SEO", "React", "Next.js"]
---

A todo application is a useful example of the boundary between search-friendly content and a private interactive product. The homepage, documentation and feature pages should be discoverable. A user's individual task list should not be exposed for search indexing.

## Identify public routes first

A public landing page explains what the tool does and includes real links to documentation or sign-in. A private dashboard requires authorization on the server or API, not just a robots directive. Search engine instructions are not an access-control mechanism.

## Give public routes meaningful initial HTML

Use descriptive titles, one clear main heading and useful introductory copy. A public page should make sense even before its interactive JavaScript loads. A framework such as [Next.js](/blog/what-is-nextjs) can render public React routes on the server or ahead of requests, while a static site generator may be simpler for documentation.

## Canonical links and real response codes

Choose one URL format and link consistently to it. Redirect moved pages to the closest actual equivalent. Return a 404 for content that genuinely does not exist. Don't redirect every invalid URL to the homepage.

Submit a sitemap containing only canonical, public pages you want indexed. Private lists, arbitrary filter parameters and generated assets are not targets for organic discovery.

## Check the result

- Open a public page with JavaScript disabled: can you read the core explanation?
- Confirm that a nonexistent URL returns a 404.
- Verify that private data cannot be retrieved by an unauthenticated request.
- Inspect page indexing and search performance in Google Search Console.
- Use lab performance tests and, when there is enough traffic, field data to track real experience.

For more practical background, see [what is the web](/blog/what-is-web), [Next.js file conventions](/blog/next-file-conventions) and [Google's SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
