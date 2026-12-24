import type { BlogPost } from "@/lib/blog"

import type { BlogPostPageProps, BlogPostParams } from "./types"

export async function resolveParams(params: BlogPostPageProps["params"]): Promise<BlogPostParams> {
  if (typeof (params as Promise<BlogPostParams>).then === "function") {
    return params as Promise<BlogPostParams>
  }
  return params as BlogPostParams
}

export function getSeriesPosts(current: BlogPost, otherPosts: BlogPost[]): BlogPost[] {
  if (!current.series) return []

  return [...otherPosts.filter((post) => post.series === current.series), current].sort((a, b) =>
    a.date.localeCompare(b.date),
  )
}

export function pickRandomPosts(posts: BlogPost[], count: number): BlogPost[] {
  if (posts.length <= count) return posts

  const copy = [...posts]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}
