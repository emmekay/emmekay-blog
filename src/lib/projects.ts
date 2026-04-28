export type Project = {
  name: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Multilingual Voice Agent",
    description:
      "A customer-support voice agent handling the top 10 languages spoken in US homes in a single deployment. No translation layer. Includes a 10-language test harness with mid-conversation language switching.",
    stack: ["Python", "OpenAI Responses API", "OpenAI TTS", "Gradio"],
    repo: "https://github.com/emmekay/multilingual-voice-agent",
    featured: true,
  },
  {
    name: "RAG + Eval Harness",
    description:
      "A retrieval-augmented generation app with a real eval harness — golden-set testing for retrieval hit rate, LLM-as-judge answer correctness, and latency. The eval caught a genuine retrieval failure mode a vibes-based test would have missed.",
    stack: ["Python", "OpenAI API", "Chroma", "Gradio"],
    repo: "https://github.com/emmekay/rag-eval-harness",
    featured: true,
  },
  {
    name: "This Site",
    description:
      "Personal blog and portfolio built with Next.js 16, MDX, and an OpenAI-powered chatbot grounded in my background and projects.",
    stack: ["Next.js", "TypeScript", "Tailwind", "OpenAI"],
    repo: "https://github.com/emmekay/emmekay-blog",
    featured: true,
  },
  {
    name: "Enablement Playbooks (AWS)",
    description:
      "Internal work — reproducible deployment templates and training curricula adopted by 150+ engineers. Not public, but the patterns show up across my writing.",
    stack: ["AWS", "Bedrock", "CloudFormation", "Enablement"],
    featured: false,
  },
];
