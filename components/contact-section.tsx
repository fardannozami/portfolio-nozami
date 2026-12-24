import { CopyEmail } from "@/components/copy-email"
import { profile } from "@/lib/profile"
import { ArrowUpRight } from "lucide-react"

const channels = [
  { label: "LinkedIn", value: "in/fardannozami", href: profile.socials.linkedin },
  { label: "GitHub", value: "@fardannozami", href: profile.socials.github },
  { label: "YouTube", value: "@programmertelo", href: profile.socials.youtube },
]

export function ContactSection() {
  return (
    <section className="page pb-20 pt-12 md:pb-28 md:pt-16" id="contact">
      <div className="card-surface grid gap-8 p-5 md:grid-cols-[1.2fr_1fr] md:gap-12 md:p-8">
        <div className="flex flex-col">
          <h2 className="text-section tracking-[-0.015em]">Contact</h2>
          <p className="mt-1.5 max-w-[46ch] text-pretty text-ink-11">
            I&apos;m open to remote backend roles and freelance projects: APIs, database tuning, or bots that automate the
            boring parts.
          </p>
          <div className="mt-6 flex flex-col gap-1 md:mt-auto md:items-start md:pt-8">
            <a href={`mailto:${profile.email}`} className="text-link flex min-h-11 items-center self-start text-title">
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>

        <ul className="self-end">
          {channels.map(({ label, value, href }) => (
            <li key={label} className="hairline-t first:border-t-0">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-13 items-center gap-2 active:text-ink-10"
              >
                <span className="text-ink-10">{label}</span>
                <span className="ml-auto underline-offset-4 decoration-ink-8 group-hover:underline">{value}</span>
                <ArrowUpRight className="size-3.5 text-ink-10" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
