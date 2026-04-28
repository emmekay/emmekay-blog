import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "../lib/posts";
import { PostCard } from "../components/PostCard";
import { siteConfig } from "../lib/site";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="space-y-14">
      <section className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex-1 space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {siteConfig.author.name}
          </h1>
          <p className="text-sm font-medium text-neutral-500">
            {siteConfig.author.role} · {siteConfig.author.location}
          </p>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {siteConfig.author.tagline}
          </p>
          <p className="text-sm text-neutral-500">
            Curious about my work? Use the chat in the bottom-right — it knows
            about my projects and background.
          </p>
        </div>
        <Image
          src={siteConfig.author.avatar}
          alt={siteConfig.author.name}
          width={128}
          height={128}
          priority
          className="h-28 w-28 shrink-0 rounded-full border border-black/5 object-cover shadow-sm dark:border-white/10 sm:h-32 sm:w-32"
        />
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Latest posts</h2>
          <Link
            href="/blog"
            className="text-sm text-neutral-500 hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-4">
          {posts.length === 0 ? (
            <p className="text-sm text-neutral-500">
              No posts yet — check back soon.
            </p>
          ) : (
            posts.map((post) => <PostCard key={post.slug} post={post} />)
          )}
        </div>
      </section>
    </div>
  );
}
