# **Pol Gubau Amores - Portfolio and Personal Blog**

## A showcase of my skills and projects

This is the repository for my personal portfolio and blog. It is built with [Astro](https://astro.build/) and TypeScript, styled with Tailwind CSS, with React used for the few interactive islands (theme toggle, mobile menu, etc).

## **Features**

- [x] **Responsive Design**, it looks good on any device!
- [x] **Dark Mode**, it has a dark mode directly adapted from the system preferences.
- [x] **Blog & Projects**, MDX-powered collections for writing and case studies.
- [x] **i18n**, fully localized in English, Spanish and Catalan.
- [x] **Animations**, subtle scroll reveals and transitions.
- [x] **SEO**, sitemap, RSS, JSON-LD, hreflang and an automated post-build validation script.
- [x] **Accessibility**, semantic markup and contrast-aware styling.
- [x] **Deployment**, it is deployed with Vercel.

## **Demo**

Visit my portfolio at **[https://polgubau.com](https://polgubau.com/)** to see the project in action!

## **Portfolio pages**

[Home](https://polgubau.com/) · [Blog](https://polgubau.com/blog) · [Projects](https://polgubau.com/projects)

The portrait used in the portfolio and social metadata is the same photograph as the [Doscientos team profile](https://doscientos.es/sobre-nosotros).

## **Technologies Used**

- [Astro](https://astro.build/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://react.dev/) (interactive islands only)
- [MDX](https://mdxjs.com/)

## **Installation**

1. Clone the repository: **`git clone https://github.com/PolGubau/astro-portfolio.git`**
2. Install dependencies: **`pnpm i`**
3. Run the development server: **`pnpm dev`**
4. Open [http://localhost:4321](http://localhost:4321) with your browser to see the result.

## **Scripts**

- `pnpm dev` - start the local dev server
- `pnpm build` - type-check, build for production and validate SEO and performance budgets against the output
- `pnpm stats:refresh` - refresh the committed statistics snapshots separately (the weekly workflow does this automatically).
- `pnpm validate:performance` - check gzip budgets for initial HTML/CSS/JS.
- `pnpm npm:downloads` - update the static npm download report manually
- `pnpm github:repos` - update the static public GitHub repository count manually
- `pnpm github:contributions` - update the static GitHub contribution report manually (requires `GITHUB_TOKEN`)
- `pnpm preview` - preview the production build locally
- `pnpm validate:seo` - run the SEO validation script against an existing `dist/` build
- `pnpm optimize:images` / `pnpm optimize:images:dry` - optimize project/blog images in `src/assets`

## **License**

This project is licensed under the MIT License - see the [LICENSE.md](https://github.com/PolGubau/portfolio/blob/main/LICENSE.txt) file for details.

## **Contact**

- **Email:** [hola@polgubau.com](mailto:hola@polgubau.com)
- **Website:** [https://www.polgubau.com](https://www.polgubau.com/)
- **LinkedIn:** [https://www.linkedin.com/in/polgubauamores/](https://www.linkedin.com/in/polgubauamores/)
- **GitHub:** [https://github.com/PolGubau](https://github.com/PolGubau)

Thanks for reading, have a nice day! 🌞

### Historical SEO routes

The main domain's exact 308 redirects are documented in `scripts/seo-redirects.json`
and checked against the generated static pages in the build. Retired content with
no relevant replacement intentionally returns 404; do not blanket-redirect it to
the homepage. The stable `/sitemap.xml` path serves the generated sitemap index.

`scripts/seo-legacy-hosts.json` documents the separately deployed Vercel
project-level redirect rules for the old blog and www hosts. Publish those rules
only after the matching destinations on the canonical domain are live. Unique
historical articles, projects and assets on www stay available at their original
paths; the migration does not remove them.

`scripts/seo-docs-hosts.json` records additional redirects for known documentation
moves and the noindex header for Storybook preview routes. Public documentation
remains indexable; only the UI preview shell and iframe variants are excluded.

### WebMCP (experimental)

Compatible browsers discover six read-only tools through `document.modelContext`: `get_profile`, `get_experience`, `search_projects`, `get_project`, `search_articles` and `get_contact_options`. They use the same published Astro content and locale as the site. No tool sends email, performs mutations or calls external services. Unsupported browsers do not load the WebMCP module; compatible browsers fetch the static locale index only when a tool is called. No additional dependencies or private packages are required.

Run `pnpm build && pnpm test:webmcp` to validate the tool contracts and language-specific public links. To inspect native discovery, use a WebMCP-enabled Chrome build and its WebMCP testing/DevTools support. WebMCP is not a remote MCP server and does not imply support by every web crawler or AI agent.
