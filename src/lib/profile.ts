import { metadata } from "./constants";

const site = metadata.links.website;
export const personId = `${site}/#person`;
export const companyId = `${metadata.links.company}/#organization`;
export const websiteId = `${site}/#website`;
export const companyNode = {
  "@type": "Organization",
  "@id": companyId,
  name: "Doscientos",
  url: metadata.links.company,
};
export const personNode = {
  "@type": "Person",
  "@id": personId,
  name: metadata.longName,
  alternateName: ["Pol Gubau", "PolGubau"],
  jobTitle: metadata.slogan,
  description: metadata.description,
  url: site,
  image: new URL(metadata.picture, site).href,
  email: metadata.links.email.replace("mailto:", ""),
  worksFor: { "@id": companyId },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Universitat Autònoma de Barcelona",
    url: "https://www.uab.cat",
  },
  sameAs: [metadata.links.github, metadata.links.linkedin, metadata.links.twitter, metadata.links.npm],
  knowsAbout: ["Software Engineering", "Product Engineering", "React", "TypeScript", "Astro", "PostgreSQL", "Model Context Protocol", "Design Systems", "Web Performance", "Accessibility"],
};

export const profileText = `# ${metadata.longName}

${metadata.description}

- Website: ${site}
- Company: ${metadata.links.company}
- Contact: ${personNode.email}
- GitHub: ${metadata.links.github}
- LinkedIn: ${metadata.links.linkedin}
- npm: ${metadata.links.npm}

## Selected work

- [Doscientos](${site}/projects/doscientos): custom software, product platform, backoffice, shared packages and MCP integrations.
- [Pol-UI](${site}/projects/polui): open-source React component library and design system.
- [Les Santes](${site}/projects/les-santes): festival platform with a mobile app, website and CMS.
- [Arenas Explorer](${site}/projects/arenas): interactive WebGL knowledge graph.
- [All projects](${site}/projects)
- [Technical articles](${site}/blog)
- [About](${site}/about)
- [Structured profile](${site}/person-schema.json)

Previous experience includes frontend engineering at Mesalvo. Education: Interactive Communication at Universitat Autònoma de Barcelona.

Current statistics and portfolio details are available on the website. npm figures aggregate packages associated with the listed user and organizations; public repositories are not equivalent to delivered projects.
`;
