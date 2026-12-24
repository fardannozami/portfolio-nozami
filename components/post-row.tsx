import type { BlogPost } from "@/lib/blog-data"
import { formatDate } from "@/lib/date"
import Image from "next/image"
import Link from "next/link"

export function PostRow({ post, as: Heading = "h3" }: { post: BlogPost; as?: "h2" | "h3" }) {
  return (
    <li className="hairline-t">
      <Link href={`/${post.slug}`} className="group grid grid-cols-[1fr_auto] gap-x-5 py-5 md:gap-x-10">
        <div className="min-w-0">
          <Heading className="line-clamp-3 text-pretty text-title decoration-ink-8 decoration-1 underline-offset-4 group-hover:underline group-active:text-ink-10">
            {post.title}
          </Heading>
          <p className="mt-1 line-clamp-2 max-w-[68ch] text-ink-11 max-md:hidden">{post.excerpt}</p>
          <p className="mt-2 text-meta text-ink-10">
            {formatDate(post.date)}, {post.readTime}
          </p>
        </div>
        {post.image && (
          <span className="relative block aspect-video w-28 self-start overflow-hidden rounded-md bg-ink-3 md:w-44">
            <Image src={post.image} alt="" fill sizes="176px" className="object-cover" unoptimized />
            <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_0.5px_rgb(var(--shadow-ink)/0.16)]" />
          </span>
        )}
      </Link>
    </li>
  )
}
