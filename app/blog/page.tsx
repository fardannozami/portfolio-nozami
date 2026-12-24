import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PostRow } from "@/components/post-row"
import { getAllBlogPostsFromBlob } from "@/lib/blog"

interface BlogPageProps {
  searchParams?: {
    page?: string | string[]
  }
}

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles about backend development, Laravel, Golang, Node.js, and database optimization.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog - ajitama.dev",
    description:
      "Technical articles about backend development, Laravel, Golang, Node.js, and database optimization.",
    url: "/blog",
    siteName: "ajitama.dev",
    type: "website",
    images: [
      {
        url: "/ajitama.png",
        width: 1200,
        height: 630,
        alt: "Fardan Nozami Ajitama",
      },
    ],
  },
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  /** ---------------------------
   * SAFE RESOLVE SEARCH PARAMS
   * --------------------------- */
  let params: { page?: string | string[] } | undefined = searchParams

  // Kadang Next.js dev mode kirim Promise, kita unwrap kalau iya
  if (params && typeof params === "object" && "then" in params) {
    params = await params
  }

  /** ---------------------------
   * PAGINATION
   * --------------------------- */
  const posts = await getAllBlogPostsFromBlob()
  const pageSize = 10

  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize))

  const pageParam = Array.isArray(params?.page)
    ? params?.page[0]
    : params?.page

  const requestedPage = Number(pageParam) || 1
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)

  const start = (currentPage - 1) * pageSize
  const pagedPosts = posts.slice(start, start + pageSize)

  /** ---------------------------
   * PAGE RENDER
   * --------------------------- */
  return (
    <>
      <Navigation />
      <main className="page pb-20 pt-12 md:pb-28 md:pt-20">
        <h1 className="text-display tracking-[-0.03em]">Writing</h1>
        <p className="mb-10 mt-3 max-w-[56ch] text-pretty text-title text-ink-11">
          Notes from building backends: Go, Laravel, databases, and software architecture.
        </p>

        {posts.length ? (
          <ul className="hairline-b">
            {pagedPosts.map((post) => (
              <PostRow key={post.slug} post={post} as="h2" />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl bg-ink-3 px-5 py-16 text-center">
            <p>No posts to show</p>
            <p className="text-ink-11">Please check back in a little while.</p>
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-6 flex items-center justify-between gap-4">
            <p className="text-meta tabular-nums text-ink-10">
              {currentPage} / {totalPages}
            </p>
            <div className="flex gap-2">
              <PagerLink page={currentPage - 1} disabled={currentPage === 1}>
                Previous
              </PagerLink>
              <PagerLink page={currentPage + 1} disabled={currentPage === totalPages}>
                Next
              </PagerLink>
            </div>
          </nav>
        )}
      </main>
      <Footer />
    </>
  )
}

function PagerLink({ page, disabled, children }: { page: number; disabled: boolean; children: string }) {
  if (disabled) {
    return (
      <span aria-disabled="true" className="btn btn-secondary pointer-events-none opacity-60">
        {children}
      </span>
    )
  }

  return (
    <Link href={`/blog?page=${page}`} className="btn btn-secondary">
      {children}
    </Link>
  )
}
