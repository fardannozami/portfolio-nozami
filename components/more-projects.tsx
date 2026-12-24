"use client"

import { ProjectLinks } from "@/components/project-links"
import { moreProjects } from "@/lib/projects"
import { useState } from "react"

const initialCount = 5

export function MoreProjects() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="mt-14">
      <h3 className="mb-4 text-title">More projects</h3>
      <ul id="more-projects" className="hairline-b">
        {moreProjects.map((project, index) => (
          <li
            key={project.title}
            hidden={!expanded && index >= initialCount}
            className="hairline-t gap-x-8 gap-y-2 py-5 not-[[hidden]]:grid md:grid-cols-[220px_1fr_auto]"
          >
            <div>
              <h4 className="text-pretty">{project.title}</h4>
              <p className="text-meta text-ink-10">{project.type}</p>
            </div>
            <div>
              <p lang="id" className="max-w-[60ch] text-pretty text-ink-11">
                {project.description}
              </p>
              <p className="mt-1.5 text-meta text-ink-10">{project.technologies.join(", ")}</p>
            </div>
            <div className="max-md:mt-2 max-md:empty:hidden">
              <ProjectLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="btn btn-secondary mt-5 max-md:w-full"
        aria-expanded={expanded}
        aria-controls="more-projects"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Show fewer" : `Show all ${moreProjects.length}`}
      </button>
    </div>
  )
}
