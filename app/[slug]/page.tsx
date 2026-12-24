import { Footer } from "@/components/footer"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { Navigation } from "@/components/navigation"
import { getAllBlogPosts, getBlogPost } from "@/lib/blog"
import { formatDate } from "@/lib/date"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getSeriesPosts, pickRandomPosts, resolveParams } from "./post-helpers"
import { MoreArticlesSection, SeriesSection } from "./post-sections"
import type { BlogPostPageProps } from "./types"

// Articles ship with the build; unknown slugs are a 404.
export const dynamicParams = false
export { generateMetadata, generateStaticParams } from "./post-metadata"

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await resolveParams(params)

  const [post, allPosts] = await Promise.all([
    getBlogPost(slug),
    getAllBlogPosts(),
  ])

  if (!post) {
    notFound()
  }

  const otherPosts = allPosts.filter((item) => item.slug !== post.slug)
  const seriesItems = getSeriesPosts(post, otherPosts)
  const hasSeries = seriesItems.length > 0
  const moreArticles = hasSeries ? [] : pickRandomPosts(otherPosts, 3)

  return (
    <>
      <Navigation />
      <main className="mx-auto w-full max-w-[calc(720px+2*var(--gutter))] px-(--gutter) pb-20 pt-6 md:pb-28 md:pt-10">
        <article>
          <Link href="/blog" className="btn btn-ghost -ml-3 px-3! text-ink-11 hover:text-ink-12">
            <ArrowLeft className="size-4" />
            All posts
          </Link>

          <header className="mb-8 mt-6 md:mt-8">
            <h1 className="text-balance text-[28px] leading-9 tracking-[-0.02em] md:text-[36px] md:leading-11">
              {post.title}
            </h1>
            <p className="mt-4 text-meta text-ink-10">
              {formatDate(post.date, { day: "numeric", month: "long", year: "numeric" })}, {post.readTime}
            </p>
            {post.tags.length > 0 && <p className="text-meta text-ink-10">{post.tags.join(", ")}</p>}
          </header>

          {post.image && (
            <div className="relative mb-10 aspect-video overflow-hidden rounded-lg bg-ink-3">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
                unoptimized
                priority
              />
            </div>
          )}

          <MarkdownRenderer content={post.content} />
        </article>

        <div className="mt-16">
          {hasSeries ? (
            <SeriesSection
              seriesName={post.series ?? "Article series"}
              currentSlug={post.slug}
              posts={seriesItems}
            />
          ) : (
            <MoreArticlesSection posts={moreArticles} />
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
