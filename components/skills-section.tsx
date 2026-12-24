import { SectionHeading } from "@/components/section-heading"

const skillCategories = [
  {
    title: "Languages & Frameworks",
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

const levels = ["Expert", "Advanced", "Intermediate"]

export function SkillsSection() {
  return (
    <section className="page py-12 md:py-14" id="skills">
      <SectionHeading title="Skills" description="Go is my daily driver. Laravel and Node.js when the product calls for them." />

      <div className="card-surface px-5 md:px-6">
        <div aria-hidden className="hidden grid-cols-[1.1fr_1fr_1.3fr_1fr] gap-x-6 py-3 text-meta text-ink-10 md:grid">
          <span />
          {levels.map((level) => (
            <span key={level}>{level}</span>
          ))}
        </div>
        {skillCategories.map(({ title, skills }) => (
          <div
            key={title}
            className="hairline-t grid gap-x-6 gap-y-3 py-5 max-md:nth-2:border-t-0 md:grid-cols-[1.1fr_1fr_1.3fr_1fr]"
          >
            <h3 className="max-md:text-title">{title}</h3>
            {levels.map((level) => {
              const names = skills.filter((skill) => skill.level === level).map((skill) => skill.name)

              return (
                <div key={level} className={`max-md:grid-cols-[112px_1fr] max-md:gap-x-4 ${names.length ? "max-md:grid" : "max-md:hidden"}`}>
                  <p className="text-ink-10 md:sr-only">{level}</p>
                  {names.length ? (
                    <ul className="text-ink-11">
                      {names.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-ink-9">–</span>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
