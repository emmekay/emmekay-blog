import { siteConfig } from "../lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/5 dark:border-white/10">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-neutral-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {siteConfig.author.name}. Built with
          Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            GitHub
          </a>
          <a
            href={siteConfig.author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
