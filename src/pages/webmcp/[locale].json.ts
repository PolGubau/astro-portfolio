import type { APIRoute } from "astro";
import { locales, localizePath, useTranslations, type Locale } from "../../i18n/utils";
import { metadata } from "../../lib/constants";
import { personNode } from "../../lib/profile";
import { getBlogs, getLocalizedProjects, parseProjectId } from "../../lib/utils";
import type { PortfolioData } from "../../lib/webmcp/tools";

export const getStaticPaths = () => locales.map((locale) => ({ params: { locale } }));
const site = metadata.links.website;
const plain = (value: string) => value.replace(/<[^>]*>/g, "");
export const GET: APIRoute = ({ params }) => {
  const locale = params.locale as Locale;
  const t = useTranslations(locale);
  const url = (path: string) => new URL(localizePath(path, locale), site).href;
  const data: PortfolioData = {
    locale,
    profile: { name: metadata.longName, role: t("about.role"), summary: plain(t("about.hero")), skills: personNode.knowsAbout, website: url("/"), source: url("/about") },
    experience: { story: [t("about.story.p1"), t("about.story.p2"), t("about.story.p3")].map(plain), currently: [t("about.currently.item1"), t("about.currently.item2"), t("about.currently.item3"), t("about.currently.item4")].map(plain), source: url("/about") },
    contact: { email: personNode.email, linkedin: metadata.links.linkedin, github: metadata.links.github, npm: metadata.links.npm, company: metadata.links.company, source: url("/about") },
    projects: getLocalizedProjects(locale).map(({ id, data }) => ({ slug: parseProjectId(id).slug, title: data.title, summary: plain(data.summary), category: data.category, tags: data.tech ?? [], url: url(`/projects/${parseProjectId(id).slug}`) })),
    articles: getBlogs().map(({ id, data }) => ({ slug: id, title: data.title, summary: plain(data.summary), tags: data.tags ?? [], url: new URL(`/blog/${id}`, site).href })),
  };
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json; charset=utf-8", "X-Robots-Tag": "noindex" } });
};
