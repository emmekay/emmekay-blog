import type { Metadata } from "next";
import { projects } from "../../lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          A selection of what I&apos;m working on.
        </p>
      </header>

      <div className="space-y-6">
        {projects.map((p) => (
          <article
            key={p.name}
            className="rounded-xl border border-black/5 p-5 transition hover:border-neutral-900/20 dark:border-white/10 dark:hover:border-white/30"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-sm text-neutral-500 hover:underline"
                >
                  GitHub →
                </a>
              )}
            </div>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              {p.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
