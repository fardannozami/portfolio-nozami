import { PostRow } from "@/components/post-row"
import { SectionHeading } from "@/components/section-heading"
import { getAllBlogPostsFromBlob } from "@/lib/blog"
import Link from "next/link"

export async function BlogSection() {
  const posts = (await getAllBlogPostsFromBlob()).slice(0, 4)

  if (!posts.length) return null

  return (
    <section className="page py-12 md:py-14" id="blog">
      <SectionHeading
        title="Writing"
        description="Technical notes on backend engineering, Go, Laravel, and databases."
      >
        <Link href="/blog" className="btn btn-secondary">
          All posts
        </Link>
      </SectionHeading>
      <ul className="hairline-b">
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </ul>
    </section>
  )
}
