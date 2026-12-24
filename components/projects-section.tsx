import { MoreProjects } from "@/components/more-projects"
import { ProjectLinks } from "@/components/project-links"
import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/lib/profile"
import { featuredProjects, type FeaturedProject } from "@/lib/projects"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

function FeaturedCard({ project, wide }: { project: FeaturedProject; wide: boolean }) {
  return (
    <article
      className={`card-surface flex min-w-0 flex-col p-2 ${wide ? "md:col-span-2 lg:grid lg:grid-cols-[1.6fr_1fr]" : ""}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[4px]">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          priority={wide}
          sizes={wide ? "(min-width: 1024px) 580px, 100vw" : "(min-width: 768px) 470px, 100vw"}
          className="object-cover object-left-top"
        />
        <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_0.5px_rgb(var(--shadow-ink)/0.16)]" />
      </div>
      <div className={`flex grow flex-col px-3 pb-3 pt-4 ${wide ? "lg:py-3 lg:pl-6 lg:pr-4" : ""}`}>
        <h3 className="text-title">{project.title}</h3>
        <p className="text-meta text-ink-10">{project.type}</p>
        <p lang="id" className="mt-3 text-pretty text-ink-11">
          {project.description}
        </p>
        <p className="mb-5 mt-3 text-meta text-ink-10">{project.technologies.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section className="page py-12 md:py-14" id="projects">
      <SectionHeading
        title="Projects"
        description="Fleet maintenance, finance systems, learning games, and WhatsApp bots."
      >
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          GitHub
          <ArrowUpRight className="size-3.5 text-ink-10" />
        </a>
      </SectionHeading>

      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {featuredProjects.map((project, index) => (
          <FeaturedCard key={project.title} project={project} wide={index === 0} />
        ))}
      </div>

      <MoreProjects />
    </section>
  )
}
