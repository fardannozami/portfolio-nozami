import { SectionHeading } from "@/components/section-heading"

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
    <section className="bg-secondary py-24" id="experience">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience"
          description="Four years of remote backend work across Golang, Laravel, and Node.js teams."
        />
        <ol>
          {experiences.map((exp) => (
            <li
              key={exp.company}
              className="grid gap-x-12 gap-y-4 border-t border-foreground/15 py-10 last:pb-0 lg:grid-cols-[1fr_1.8fr]"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">{exp.title}</h3>
                <p className="mt-1 text-lg font-medium text-primary">{exp.company}</p>
                <p className="mt-2 text-muted-foreground">{exp.period}</p>
                {exp.current && (
                  <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
                    Current role
                  </p>
                )}
              </div>
              <div>
                <p className="max-w-[70ch] leading-relaxed text-muted-foreground">{exp.description}</p>
                <p className="mt-4 text-sm font-medium text-foreground">{exp.technologies.join(", ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
