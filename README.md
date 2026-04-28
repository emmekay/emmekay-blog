# emmekay-blog

Personal blog + portfolio site for Emilia Kobina, with an AI chatbot that answers questions about projects and background.

Built with [Next.js 15](https://nextjs.org) (App Router), TypeScript, Tailwind CSS v4, MDX, and the OpenAI API.

## Features

- **MDX blog** — posts live in `content/posts/*.mdx`, frontmatter parsed with `gray-matter`.
- **Projects page** — edit the list in `src/lib/projects.ts`.
- **AI chatbot** — floating widget powered by OpenAI, grounded in site content via a system prompt.
- **Syntax highlighting** — `rehype-highlight` with GitHub Dark theme.
- **Static generation** — blog posts are pre-rendered with `generateStaticParams`.

## Project layout

```
src/
  app/
    api/chat/route.ts    # POST /api/chat — OpenAI proxy
    blog/[slug]/page.tsx # dynamic post page
    blog/page.tsx        # post index
    projects/page.tsx
    about/page.tsx
    page.tsx             # home
    layout.tsx
  components/
    Navbar.tsx
    Footer.tsx
    PostCard.tsx
    Chatbot.tsx
  lib/
    site.ts              # site config (name, nav, bio)
    posts.ts             # MDX loader
    projects.ts          # project list
    utils.ts
content/
  posts/*.mdx            # blog posts
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env file and add your OpenAI key:

   ```bash
   cp .env.example .env.local
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Writing a new post

Create a file in `content/posts/my-post.mdx`:

```mdx
---
title: "My Post Title"
description: "A short summary"
date: "2026-05-01"
tags: ["ai", "career"]
---

Write your content here. MDX supports standard Markdown plus GFM tables, task lists, and code blocks.
```

The post will appear automatically on `/blog` and `/`.

Set `draft: true` in frontmatter to hide a post.

## Deployment

Designed for Vercel. Set `OPENAI_API_KEY` in the project environment variables before deploying.

```bash
npm run build
npm run start
```
