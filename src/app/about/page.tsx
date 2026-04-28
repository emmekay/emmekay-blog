import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.author.name}`,
};

export default function AboutPage() {
  return (
    <article className="space-y-6">
      <div className="flex items-center gap-5">
        <Image
          src={siteConfig.author.avatar}
          alt={siteConfig.author.name}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full border border-black/5 object-cover dark:border-white/10"
        />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">About</h1>
          <p className="text-sm text-neutral-500">
            {siteConfig.author.role} · {siteConfig.author.location}
          </p>
        </div>
      </div>

      <p className="text-lg text-neutral-700 dark:text-neutral-300">
        I&apos;m Emilia — a Solutions Architect at AWS working with UK financial
        services customers on cloud and generative AI. Currently based in
        London, relocating back to Houston, TX.
      </p>

      <p className="text-neutral-700 dark:text-neutral-300">
        Day to day, I design production RAG and agentic AI systems on Amazon
        Bedrock, author LLM observability patterns, and advise banking and
        payments teams on AWS architecture. I&apos;ve delivered 25+ technical
        workshops and executive briefings, and shipped enablement playbooks and
        deployment templates used by 150+ engineers.
      </p>

      <p className="text-neutral-700 dark:text-neutral-300">
        My path into tech wasn&apos;t linear. I started out managing fitness
        teams and leading client programmes in Houston, moved into senior
        wellness programme management at Optum, then did an MSc in Computer
        Science at Cardiff University before joining AWS through the Tech U
        graduate programme. The people-leadership and communication skills I
        built coaching clients turned out to be the same skills that make
        technical enablement work at scale.
      </p>

      <p className="text-neutral-700 dark:text-neutral-300">
        This site is where I write about what I&apos;m building: AI project
        walkthroughs, practical notes on RAG and agentic systems, voice AI
        experiments, and the occasional reflection on moving from fitness into
        tech.
      </p>

      <h2 className="pt-4 text-xl font-semibold tracking-tight">
        A few things I&apos;ve worked on
      </h2>
      <ul className="list-disc space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
        <li>
          Architected production generative AI solutions using RAG and agentic
          workflows on Amazon Bedrock
        </li>
        <li>
          Built LLM observability and reliability patterns that cut incident
          restoration time significantly
        </li>
        <li>
          Delivered workshops, immersion days, and executive briefings across
          UK Financial Services
        </li>
        <li>
          Side projects on OpenAI&apos;s Realtime stack (voice agents) and RAG
          evaluation tooling
        </li>
      </ul>

      <h2 className="pt-4 text-xl font-semibold tracking-tight">Find me</h2>
      <ul className="space-y-1 text-neutral-700 dark:text-neutral-300">
        <li>
          GitHub:{" "}
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            @{siteConfig.author.githubHandle}
          </a>
        </li>
        <li>
          LinkedIn:{" "}
          <a
            href={siteConfig.author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            {siteConfig.author.linkedinHandle}
          </a>
        </li>
        <li>
          Email:{" "}
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="underline underline-offset-4"
          >
            {siteConfig.author.email}
          </a>
        </li>
      </ul>
    </article>
  );
}
