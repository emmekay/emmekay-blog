import Link from "next/link";
import { formatDate } from "../lib/utils";
import type { Post } from "../lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group border-b border-black/5 py-6 last:border-b-0 dark:border-white/10">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight group-hover:underline">
            {post.title}
          </h2>
          <time className="shrink-0 text-sm text-neutral-500">
            {formatDate(post.date)}
          </time>
        </div>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          {post.description}
        </p>
        <p className="mt-3 text-xs text-neutral-500">{post.readingTime}</p>
      </Link>
    </article>
  );
}
