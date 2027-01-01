/** Native WebMCP contract. Only public, read-only portfolio information. */
export interface Entry {
  slug: string;
  title: string;
  summary: string;
  url: string;
  tags: string[];
  category?: string;
}
export interface PortfolioData {
  locale: string;
  profile: unknown;
  experience: unknown;
  contact: unknown;
  projects: Entry[];
  articles: Entry[];
}
type Result = { content: { type: "text"; text: string }[]; isError?: boolean };
export interface Tool {
  name: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: true };
  execute(input: unknown, context?: { signal?: AbortSignal }): Promise<Result>;
}
export interface ModelContext {
  registerTool(tool: Tool, options: { signal: AbortSignal }): Promise<void> | void;
}
const text = (value: unknown, isError = false): Result => ({
  content: [{ type: "text", text: JSON.stringify(value) }],
  ...(isError ? { isError: true } : {}),
});
const schema = (properties: object = {}, required: string[] = []) => ({
  type: "object", properties, required, additionalProperties: false,
});
const querySchema = schema({
  query: { type: "string", maxLength: 120, description: "Search title, summary, category or technology/tag. Omit for all entries." },
  limit: { type: "integer", minimum: 1, maximum: 50, default: 10 },
});
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
function search(entries: Entry[], input: Record<string, unknown>, locale: string) {
  const query = input.query ?? "";
  const limit = input.limit ?? 10;
  if (typeof query !== "string" || query.length > 120 || typeof limit !== "number" || !Number.isInteger(limit) || limit < 1 || limit > 50) {
    throw new Error("Provide a search string up to 120 characters and an integer limit between 1 and 50.");
  }
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const matches = entries.filter((entry) => {
    const haystack = normalize([entry.slug, entry.title, entry.summary, entry.category, ...entry.tags].join(" "));
    return words.every((word) => haystack.includes(word));
  });
  return { locale, total: matches.length, items: matches.slice(0, limit) };
}
export function createTools(load: (signal?: AbortSignal) => Promise<PortfolioData>): Tool[] {
  function tool(name: string, description: string, inputSchema: object, allowed: string[], run: (data: PortfolioData, input: Record<string, unknown>) => unknown): Tool {
    return { name, description, inputSchema, annotations: { readOnlyHint: true }, async execute(input, context) {
      try {
        if (!input || typeof input !== "object" || Array.isArray(input) || Object.keys(input).some((key) => !allowed.includes(key))) {
          return text({ error: "Invalid tool arguments." }, true);
        }
        context?.signal?.throwIfAborted();
        const data = await load(context?.signal);
        context?.signal?.throwIfAborted();
        return text(run(data, input as Record<string, unknown>));
      } catch (error) {
        return text({ error: error instanceof Error ? error.message : "Unable to read portfolio data." }, true);
      }
    } };
  }
  return [
    tool("get_profile", "Get Pol Gubau Amores' public professional profile, current role, skills and website. Returns source links.", schema(), [], (d) => d.profile),
    tool("get_experience", "Read Pol's publicly documented career, education and current responsibilities, with the About page as source.", schema(), [], (d) => d.experience),
    tool("search_projects", "Find published portfolio projects by keyword, category or technology; returns summaries, slugs and canonical project links.", querySchema, ["query", "limit"], (d, i) => search(d.projects, i, d.locale)),
    tool("get_project", "Get a published project by its exact slug from search_projects, including technologies, description and source link.", schema({ slug: { type: "string", minLength: 1, maxLength: 100 } }, ["slug"]), ["slug"], (d, i) => {
      if (typeof i.slug !== "string" || !/^[a-z0-9-]{1,100}$/.test(i.slug)) throw new Error("Provide a valid project slug.");
      const project = d.projects.find((p) => p.slug === i.slug);
      if (!project) throw new Error("Project not found. Use search_projects to find published slugs.");
      return project;
    }),
    tool("search_articles", "Find published technical blog articles by keyword or tag. Articles are written in English; links point to the original article.", querySchema, ["query", "limit"], (d, i) => search(d.articles, i, "en")),
    tool("get_contact_options", "Get Pol's public email and professional links. Does not send messages or perform external actions.", schema(), [], (d) => d.contact),
  ];
}

/** Registration is atomic from our perspective: a failed registration removes all of ours. */
export async function registerPortfolioTools(context: ModelContext, tools: Tool[], controller: AbortController) {
  try {
    for (const tool of tools) {
      controller.signal.throwIfAborted();
      await context.registerTool(tool, { signal: controller.signal });
    }
  } catch (error) {
    controller.abort();
    throw error;
  }
}
