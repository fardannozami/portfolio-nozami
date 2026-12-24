import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { Github, Globe, Linkedin, Mail, MapPin, Youtube } from "lucide-react"

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", value: "in/fardannozami", href: profile.socials.linkedin, icon: Linkedin },
  { label: "GitHub", value: "@fardannozami", href: profile.socials.github, icon: Github },
  { label: "YouTube", value: "@programmertelo", href: profile.socials.youtube, icon: Youtube },
]

export function ContactSection() {
  return (
    <section className="bg-accent py-24 text-accent-foreground" id="contact">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            Let&apos;s build something reliable together.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
            I&apos;m open to remote backend roles and freelance projects — APIs, database tuning, or bots that automate
            the boring parts. Whether you have a question or just want to say hi, my inbox is open.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-accent-foreground px-6 text-base font-semibold text-white hover:bg-accent-foreground/85"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" />
                Send an email
              </a>
            </Button>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
            <a href={profile.website} className="flex items-center gap-1.5 underline-offset-4 hover:underline">
              <Globe className="h-4 w-4" />
              ajitama.dev
            </a>
          </div>
        </div>

        <ul>
          {channels.map(({ label, value, href, icon: Icon }) => (
            <li key={label} className="border-b border-accent-foreground/25">
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5"
              >
                <Icon className="h-6 w-6 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-sm">{label}</span>
                  <span className="block truncate text-lg font-semibold underline-offset-4 group-hover:underline">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
