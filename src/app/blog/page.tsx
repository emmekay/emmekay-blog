import type { Metadata } from "next";
import { getAllPosts } from "../../lib/posts";
import { PostCard } from "../../components/PostCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on AI, engineering, and career change.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Notes on AI, engineering, and switching careers.
        </p>
      </header>

      <div>
        {posts.length === 0 ? (
          <p className="text-sm text-neutral-500">No posts yet.</p>
        ) : (
          posts.map((post) => <PostCard key={post.slug} post={post} />)
        )}
      </div>
    </div>
  );
}
