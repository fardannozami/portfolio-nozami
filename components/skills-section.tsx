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
  Expert: "border-primary/40 bg-primary/10 text-primary",
  Advanced: "border-accent/40 bg-accent/10 text-accent",
  Intermediate: "border-border bg-muted text-muted-foreground",
}

export function SkillsSection() {
  return (
    <section className="py-24" id="skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="What I work with"
          title="Skills & Technologies"
          description="A backend-first toolkit for building APIs that stay fast, secure, and easy to maintain."
        >
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            {Object.entries(levelStyles).map(([level, style]) => (
              <span key={level} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full border ${style}`} />
                {level}
              </span>
            ))}
          </div>
        </SectionHeading>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map(({ title, icon: Icon, description, skills }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-1 mb-5 text-sm text-muted-foreground">{description}</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`rounded-full border px-3 py-1 font-mono text-xs ${levelStyles[skill.level]}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
