import { profile } from "@/lib/profile"

const facts = [
  { label: "Now", value: "PT Digdaya Inovasi Gemilang" },
  { label: "Daily stack", value: "Go, PostgreSQL, Redis" },
  { label: "Based in", value: profile.location },
]

export function HeroSection() {
  return (
    <section
      id="about"
      className="page grid gap-10 pb-16 pt-14 md:pb-20 md:pt-24 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-16"
    >
      <div>
        <h1 className="text-balance text-display tracking-[-0.03em]">
          {profile.name}
          <span className="block text-ink-10">{profile.role}</span>
        </h1>
        <p className="mt-5 max-w-[52ch] text-pretty text-title text-ink-11">{profile.summary}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Email me
          </a>
          <a href="#projects" className="btn btn-secondary">
            See projects
          </a>
        </div>
      </div>

      <dl className="card-surface px-5 text-body">
        {facts.map((fact) => (
          <div key={fact.label} className="hairline-b flex justify-between gap-6 py-3">
            <dt className="shrink-0 text-ink-10">{fact.label}</dt>
            <dd className="text-right">{fact.value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-6 py-3">
          <dt className="shrink-0 text-ink-10">Status</dt>
          <dd className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-(--green-9)" />
            Open to remote work
          </dd>
        </div>
      </dl>
    </section>
  )
}
