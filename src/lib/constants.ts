import path from "node:path";
import githubRepositoriesReport from "./github-stats/github-repos.json";
import npmDownloadsReport from "./npm-stats/npm-downloads.json";

const githubRepositories = String(githubRepositoriesReport.repositories);
const npmDownloads = String(npmDownloadsReport.totals.downloads);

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
  picture: "/profile-photo.webp",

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
  vercelViews: "1M+",

  homeOgImage: "assets/thumbnail.webp",
};
