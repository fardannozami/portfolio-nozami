import Link from "next/link"

import { PostRow } from "@/components/post-row"
import type { BlogPost } from "@/lib/blog-data"

type SeriesSectionProps = {
  seriesName: string
  currentSlug: string
  posts: BlogPost[]
}

export function SeriesSection({ seriesName, currentSlug, posts }: SeriesSectionProps) {
  if (!posts.length) return null

  return (
    <section className="card-surface p-2">
      <h2 className="px-3 pb-2 pt-3 text-title">{seriesName}</h2>
      <ol className="space-y-0.5">
        {posts.map((item, index) => {
          const isActive = item.slug === currentSlug

          return (
            <li key={item.slug}>
              <Link
                href={`/${item.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 gap-3 rounded-[4px] px-3 py-2.5 transition-colors duration-150 ease-out ${
                  isActive ? "bg-ink-3 text-ink-12" : "text-ink-11 hover:bg-ink-2 hover:text-ink-12 dark:hover:bg-ink-3/50"
                }`}
              >
                <span className="w-5 shrink-0 tabular-nums text-ink-10">{index + 1}</span>
                <span className="text-pretty">{item.title}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function MoreArticlesSection({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null

  return (
    <section>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-section tracking-[-0.015em]">More posts</h2>
        <Link href="/blog" className="btn btn-secondary">
          All posts
        </Link>
      </div>
      <ul className="hairline-b">
        {posts.map((item) => (
          <PostRow key={item.slug} post={item} />
        ))}
      </ul>
    </section>
  )
}
