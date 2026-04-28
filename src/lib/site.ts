export const siteConfig = {
  name: "Emilia Kobina",
  title: "Emilia Kobina — Solutions Architect & AI Enablement",
  description:
    "Solutions Architect at AWS focused on generative AI, cloud architecture, and enablement. Notes on RAG, agentic systems, voice AI, and building credibility as a technical communicator.",
  url: "https://emmekay.github.io",
  author: {
    name: "Emilia Kobina",
    handle: "emmekay",
    role: "Solutions Architect, AWS",
    location: "London, UK — relocating to Houston, TX",
    avatar: "/profile.jpg",
    tagline: "Shipping production GenAI on AWS — and teaching others to do the same.",
    bio: "I'm a Solutions Architect at AWS working with UK financial services customers on cloud and generative AI. I design production RAG and agentic workflows, run enablement programmes, and speak at industry events. Before tech I led fitness teams in Houston — this site is where I write about what I build and learn.",
    email: "emmekobina@gmail.com",
    github: "https://github.com/emmekay",
    linkedin: "https://www.linkedin.com/in/emilia-kobina",
    githubHandle: "emmekay",
    linkedinHandle: "emilia-kobina",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
