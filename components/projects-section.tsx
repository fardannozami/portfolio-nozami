import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/lib/profile"
import { featuredProjects, moreProjects, type FeaturedProject, type Project } from "@/lib/projects"
import { cn } from "@/lib/utils"
import { ArrowUpRight, Github } from "lucide-react"
import Image from "next/image"

const linkClass =
  "inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.github) {
    return <p className="text-sm text-muted-foreground">No public link</p>
  }

  return (
    <div className="flex flex-wrap gap-x-6">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Visit site
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Github className="h-4 w-4" />
          Source
          <span className="sr-only"> code: {project.title}</span>
        </a>
      )}
    </div>
  )
}

function FeaturedCard({ project, wide }: { project: FeaturedProject; wide: boolean }) {
  return (
    <article
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-3xl bg-secondary",
        wide && "md:col-span-2 lg:grid lg:grid-cols-[1.55fr_1fr]",
      )}
    >
      <div className={cn("relative aspect-[16/10] overflow-hidden", wide && "lg:aspect-auto lg:min-h-[26rem]")}>
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-left-top"
        />
      </div>
      <div className={cn("flex grow flex-col p-6 sm:p-8", wide && "lg:justify-center lg:p-10")}>
        <p className="text-sm font-medium text-primary">{project.type}</p>
        <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
        {project.highlights && (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-sm font-medium text-foreground">{project.technologies.join(", ")}</p>
        <div className={cn("pt-4", !wide && "mt-auto")}>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section className="py-24" id="projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Projects"
          description="Fleet maintenance, finance systems, learning games, and WhatsApp bots I have built and maintained."
        >
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            More on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.title} project={project} wide={index === 0} />
          ))}
        </div>

        <h3 className="mb-2 mt-20 font-display text-3xl font-bold tracking-tight text-foreground">More projects</h3>
        <ul className="grid md:grid-cols-2 md:gap-x-12">
          {moreProjects.map((project) => (
            <li key={project.title} className="flex min-w-0 flex-col border-b border-border py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h4 className="font-display text-xl font-bold text-foreground">{project.title}</h4>
                <span className="text-sm text-muted-foreground">{project.type}</span>
              </div>
              <p className="mt-2 leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mb-2 mt-3 text-sm font-medium text-foreground">{project.technologies.join(", ")}</p>
              <div className="mt-auto">
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
