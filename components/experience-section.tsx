import { SectionHeading } from "@/components/section-heading"

const experiences = [
  {
    title: "Software Engineer (Backend)",
    company: "PT Digdaya Inovasi Gemilang",
    period: "Sep 2023 – Present",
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
    period: "Aug 2022 – Aug 2023",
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
    period: "Jan 2022 – Dec 2022",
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
    <section className="page py-12 md:py-14" id="experience">
      <SectionHeading title="Experience" description="Three companies, all remote, across Go, Laravel, and Node.js teams." />
      <ol className="hairline-b">
        {experiences.map((exp) => (
          <li key={exp.company} className="hairline-t grid gap-x-8 gap-y-3 py-6 md:grid-cols-[220px_1fr]">
            <p className="tabular-nums text-ink-10">{exp.period}</p>
            <div>
              <h3 className="text-title">{exp.title}</h3>
              <p className="text-ink-11">{exp.company}</p>
              <p className="mt-3 max-w-[68ch] text-pretty text-ink-11">{exp.description}</p>
              <p className="mt-3 text-meta text-ink-10">{exp.technologies.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
