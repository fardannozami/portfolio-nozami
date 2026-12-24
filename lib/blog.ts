import matter from "gray-matter"
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { cache } from "react"
import { z } from "zod"

const postsDir = path.join(process.cwd(), "content/posts")
const wordsPerMinute = 200

const frontmatterSchema = z.object({
  title: z.string().min(1),
  date: z.coerce.date(),
  excerpt: z.string().min(1),
  tags: z.array(z.string()).default([]),
  series: z.string().optional(),
  cover: z.string().optional(),
})

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
  series?: string
  image?: string
}

async function readPost(file: string): Promise<BlogPost> {
  const { data, content } = matter(await readFile(path.join(postsDir, file), "utf8"))
  const frontmatter = frontmatterSchema.safeParse(data)

  // Fail the build instead of publishing a broken or missing article.
  if (!frontmatter.success) {
    throw new Error(`Invalid frontmatter in content/posts/${file}: ${frontmatter.error.message}`)
  }

  const { date, cover, ...rest } = frontmatter.data
  const minutes = Math.max(1, Math.ceil(content.trim().split(/\s+/).length / wordsPerMinute))

  return {
    ...rest,
    slug: file.replace(/\.md$/, ""),
    content,
    date: date.toISOString(),
    readTime: `${minutes} min read`,
    image: cover,
  }
}

/** Every article in content/posts, newest first. */
export const getAllBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const files = (await readdir(postsDir)).filter((file) => file.endsWith(".md"))
  const posts = await Promise.all(files.map(readPost))

  return posts.sort((a, b) => b.date.localeCompare(a.date))
})

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  return (await getAllBlogPosts()).find((post) => post.slug === slug)
}
