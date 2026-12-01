import { SectionHeading } from "@/components/section-heading"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Software Engineer (Backend)",
    company: "PT Digdaya Inovasi Gemilang",
    current: true,
    period: "September 2023 — Present (Remote)",
    description:
      "Played a key role in developing and maintaining high-performance backend systems for production-grade web applications. Designed and built scalable services using Golang and PostgreSQL, optimized database performance, and ensured reliable deployments using Docker on AWS EC2. Implemented CI/CD pipelines with GitHub Actions to automate testing and deployment, improving delivery speed and system reliability.",
    technologies: [
      "Golang",
      "PostgreSQL",
      "Docker",
      "AWS EC2",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Backend Developer",
    company: "PT Inosoft",
    period: "August 2022 — August 2023 (Remote)",
    description:
      "Developed and maintained backend services using Laravel and MySQL. Responsible for designing and optimizing database schemas, building secure and scalable RESTful APIs, and integrating third-party services. Actively handled bug fixes, feature enhancements, and performance improvements while maintaining clean and well-versioned code using Git.",
    technologies: [
      "Laravel",
      "MySQL",
      "REST API",
      "Git",
      "Backend Architecture",
    ],
  },
  {
    title: "Node.js Developer",
    company: "PT Sambung Digital Indonesia",
    period: "January 2022 — December 2022 (Remote)",
    description:
      "Worked as a Node.js Developer focusing on backend application development using Express.js and PostgreSQL. Built REST APIs, handled server-side rendering with EJS, and managed application deployments on AWS EC2. Provided technical support during product rollout and assisted the team in debugging and resolving production issues.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "EJS",
      "AWS EC2",
      "REST API",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section className="py-24 bg-secondary/40" id="experience">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Where I've worked"
          title="Experience"
          description="Four years of remote backend work across Golang, Laravel, and Node.js teams."
        />
        <ol className="relative space-y-10 border-l border-border pl-8 sm:pl-10">
          {experiences.map((exp) => (
            <li key={exp.company} className="relative">
              <span
                className={`absolute -left-[calc(2rem+1px)] sm:-left-[calc(2.5rem+1px)] top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border ${
                  exp.current
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                <Briefcase className="h-4 w-4" />
              </span>
              <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {exp.current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                    {exp.period}
                  </span>
                </div>
                <p className="text-muted-foreground mb-5 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
