import path from "node:path";
import githubRepositoriesReport from "./github-stats/github-repos.json";
import npmDownloadsReport from "./npm-stats/npm-downloads.json";

const githubRepositories = String(githubRepositoriesReport.repositories);
const npmDownloads = String(npmDownloadsReport.totals.downloads);

// Only the start year is known. Count completed years conservatively, at year-end.
const now = new Date();
const softwareStartYear = 2019;
const experienceYears =
  now.getUTCFullYear() - softwareStartYear -
  Number(now.getTime() < Date.UTC(now.getUTCFullYear(), 11, 31));

export const formatThousands = (value: number | string) =>
  Number(value) >= 1_000
    ? `${Math.floor(Number(value) / 1_000)}k+`
    : String(value);

export const paths = {
  projects: path.join(process.cwd(), "src", "content", "projects"),
  blogs: path.join(process.cwd(), "src", "content", "blog"),
};
export const metadata = {
  title: "Pol Gubau Amores | CTO & Software Engineer",
  description:
    "Co-founder and CTO of Doscientos. Software engineer based in Mataró, Barcelona, building custom software, accessible digital products and AI integrations.",
  name: "Pol Gubau",
  longName: "Pol Gubau Amores",
  slogan: "Co-founder & CTO at Doscientos · Software Engineer",
  picture: "/pol-gubau-amores.webp",
  pictureWidth: 600,
  pictureHeight: 822,

  links: {
    website: "https://polgubau.com",
    company: "https://doscientos.es",
    twitter: "https://x.com/PolGubau",
    github: "https://github.com/polgubau",
    linkedin: "https://www.linkedin.com/in/polgubauamores/",
    email: "mailto:hola@polgubau.com",
    npm: "https://www.npmjs.com/~polgubau",
  },

  npmDownloads,
  githubRepositories,
  experienceYears,
  vercelViews: "1M+",

};
