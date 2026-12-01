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
    <section className="py-24" id="contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 sm:px-12">
          <div className="absolute inset-0 bg-grid mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
          <div className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="mb-3 flex items-center gap-3 font-mono text-sm text-primary">
                <span>05</span>
                <span className="h-px w-8 bg-primary/50" />
                <span>Get in touch</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-5 text-balance">
                Let&apos;s build something <span className="text-gradient">reliable</span> together.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl text-pretty">
                I&apos;m open to remote backend roles and freelance projects — APIs, database tuning, or bots that
                automate the boring parts. Whether you have a question or just want to say hi, my inbox is open.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/25">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" />
                    Send an email
                  </a>
                </Button>
                <span className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    {profile.location}
                  </span>
                  <a href={profile.website} className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Globe className="h-4 w-4 text-primary" />
                    ajitama.dev
                  </a>
                </span>
              </div>
            </div>

            <ul className="grid gap-3">
              {channels.map(({ label, value, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border bg-background/60 p-4 backdrop-blur transition-colors hover:border-primary/50"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">{label}</span>
                      <span className="block truncate font-medium text-foreground group-hover:text-primary transition-colors">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
