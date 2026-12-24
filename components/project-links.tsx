import type { Project } from "@/lib/projects"
import { ArrowUpRight } from "lucide-react"

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Visit site", href: project.live },
    { label: "Source", href: project.github },
  ].filter((link) => link.href)

  if (!links.length) return null

  return (
    <div className="mt-auto flex gap-2">
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.title}`}
          className="btn btn-secondary max-md:flex-1"
        >
          {label}
          <ArrowUpRight className="size-3.5 text-ink-10" />
        </a>
      ))}
    </div>
  )
}
