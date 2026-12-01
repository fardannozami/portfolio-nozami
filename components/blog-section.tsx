import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { getAllBlogPostsFromBlob } from "@/lib/blog"
import { formatDate } from "@/lib/date"

export async function BlogSection() {
  const posts = (await getAllBlogPostsFromBlob()).slice(0, 3)

  return (
    <section className="py-24 bg-secondary/40" id="blog">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Latest articles"
          title="Writing"
          description="Technical notes on backend engineering, Golang, Laravel, and databases."
        >
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            View all posts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHeading>

        {posts.length ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/${post.slug}`}>
                <Card className="h-full rounded-2xl bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 cursor-pointer group">
                  <CardContent className="p-6 flex flex-col h-full">
                    {post.image && (
                      <div className="relative mb-4 h-40 overflow-hidden rounded-lg border border-border/60 bg-muted">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 grow line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Belum ada artikel yang tersedia.</p>
        )}

        <Link
          href="/blog"
          className="flex sm:hidden items-center justify-center gap-2 mt-8 text-primary hover:text-primary/80 transition-colors font-medium"
        >
          View all posts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
