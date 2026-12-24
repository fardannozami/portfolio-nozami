import { SectionHeading } from "@/components/section-heading"
import { Boxes, Code2, Database, Server } from "lucide-react"

const skillCategories = [
  {
    title: "Languages & Frameworks",
    icon: Code2,
    description: "Go is my daily driver; Laravel and Node.js when the product calls for them.",
    skills: [
      { name: "Golang", level: "Expert" },
      { name: "Laravel", level: "Expert" },
      { name: "PHP", level: "Expert" },
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    description: "Schema design, query tuning, and caching for high-traffic workloads.",
    skills: [
      { name: "PostgreSQL", level: "Expert" },
      { name: "MySQL", level: "Expert" },
      { name: "Redis", level: "Advanced" },
      { name: "SQLite", level: "Advanced" },
      { name: "MongoDB", level: "Intermediate" },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Server,
    description: "Containerized deployments with automated pipelines from commit to production.",
    skills: [
      { name: "Docker", level: "Advanced" },
      { name: "AWS EC2", level: "Advanced" },
      { name: "GitHub Actions", level: "Advanced" },
      { name: "Linux", level: "Advanced" },
      { name: "Git", level: "Expert" },
      { name: "Grafana & Loki", level: "Intermediate" },
    ],
  },
  {
    title: "Architecture",
    icon: Boxes,
    description: "Clean, well-versioned services designed to scale with the business.",
    skills: [
      { name: "REST API", level: "Expert" },
      { name: "Concurrency", level: "Advanced" },
      { name: "Queues & Workers", level: "Advanced" },
      { name: "State Machines", level: "Advanced" },
      { name: "Offline-first Sync", level: "Advanced" },
      { name: "WhatsApp Bots", level: "Advanced" },
    ],
  },
]

const levelStyles: Record<string, string> = {
  Expert: "border-primary bg-primary text-primary-foreground",
  Advanced: "border-primary text-foreground",
  Intermediate: "border-dashed border-muted-foreground/60 text-muted-foreground",
}

export function SkillsSection() {
  return (
    <section className="py-24" id="skills">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills"
          description="A backend-first toolkit for building APIs that stay fast, secure, and easy to maintain."
        >
          <div className="flex flex-wrap gap-2 text-sm">
            {Object.entries(levelStyles).map(([level, style]) => (
              <span key={level} className={`rounded-full border px-3 py-1 ${style}`}>
                {level}
              </span>
            ))}
          </div>
        </SectionHeading>

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {skillCategories.map(({ title, icon: Icon, description, skills }) => (
            <div key={title}>
              <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-foreground">
                <Icon className="h-6 w-6 text-primary" />
                {title}
              </h3>
              <p className="mb-5 mt-2 text-muted-foreground">{description}</p>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`rounded-full border px-4 py-1.5 font-medium ${levelStyles[skill.level]}`}
                  >
                    {skill.name}
                    <span className="sr-only"> ({skill.level})</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
