---
title: "What is the World Wide Web? URLs, HTTP, HTML and browsers"
seoTitle: "What Is the Web? URLs, HTTP, HTML and Browsers"
seoDescription: "Understand what happens when you open a website, from URL and DNS resolution to HTTP, HTML, CSS, JavaScript and browser rendering."
publishedAt: "2023-10-27"
updatedAt: "2026-12-31"
summary: "A beginner-friendly explanation of what happens when you open a website."
tags: ["Web", "Frontend", "HTML"]
---

The World Wide Web is a system of connected resources that we navigate using hyperlinks and URLs. The internet is the wider network infrastructure; the web is one set of services built on that infrastructure.

## What happens when you visit a website?

When you open a URL, the browser resolves the domain name, establishes a connection and requests a resource from a server using HTTP. HTTPS protects the connection with encryption. The server sends a response with a status code, headers and often an HTML document.

The browser parses that HTML, requests resources such as stylesheets and images, and renders the page. It can execute JavaScript to make the page interactive. A link takes the user to another resource, which is why meaningful, stable URLs matter.

## The building blocks

- **HTML** describes document structure and meaning: headings, links, forms and content.
- **CSS** describes visual presentation, layout and responsive behavior.
- **JavaScript** handles application logic, interactions and data updates.

A framework is not required to build a useful website. As an interface grows, tools such as [React](/blog/what-is-react), [Vue](/blog/what-is-vue) and [Angular](/blog/what-is-angular) can organize complex interactive UI.

## A minimal page

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first page</title>
  </head>
  <body>
    <main>
      <h1>Hello, web!</h1>
      <p>This page is a document connected to the rest of the web.</p>
      <a href="https://developer.mozilla.org/">Learn web development</a>
    </main>
  </body>
</html>
```

Even this page has semantic structure, a title and a link. Start here before adding tooling. Learn more with [MDN's explanation of how the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works).
