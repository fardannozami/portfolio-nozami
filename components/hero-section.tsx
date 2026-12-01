import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { ArrowRight, Github, Linkedin, Mail, MapPin, Youtube } from "lucide-react"

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  { label: "YouTube", href: profile.socials.youtube, icon: Youtube },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
]

const codeLines = [
  { indent: 0, tokens: [["kw", "type "], ["ty", "Engineer "], ["kw", "struct"], ["p", " {"]] },
  { indent: 1, tokens: [["id", "Name     "], ["ty", "string"]] },
  { indent: 1, tokens: [["id", "Focus    "], ["p", "[]"], ["ty", "string"]] },
  { indent: 1, tokens: [["id", "Remote   "], ["ty", "bool"]] },
  { indent: 0, tokens: [["p", "}"]] },
  { indent: 0, tokens: [] },
  { indent: 0, tokens: [["id", "me "], ["p", ":= "], ["ty", "Engineer"], ["p", "{"]] },
  { indent: 1, tokens: [["id", "Name"], ["p", ":   "], ["str", '"Fardan Nozami Ajitama"'], ["p", ","]] },
  { indent: 1, tokens: [["id", "Focus"], ["p", ":  []"], ["ty", "string"], ["p", "{"], ["str", '"Go"'], ["p", ", "], ["str", '"APIs"'], ["p", ", "], ["str", '"SQL"'], ["p", "},"]] },
  { indent: 1, tokens: [["id", "Remote"], ["p", ": "], ["kw", "true"], ["p", ","]] },
  { indent: 0, tokens: [["p", "}"]] },
] as const

const tokenColors: Record<string, string> = {
  kw: "text-accent",
  ty: "text-primary",
  id: "text-foreground",
  str: "text-emerald-600 dark:text-emerald-400",
  p: "text-muted-foreground",
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center pt-16" id="about">
      <div className="absolute inset-0 bg-grid mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <p className="font-mono text-sm text-primary mb-3">Hi, my name is</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4 text-balance">
              {profile.name}
            </h1>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-6">
              <span className="text-gradient">{profile.role}</span>
              <span className="text-muted-foreground"> who ships reliable systems.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl text-pretty">
              {profile.summary}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/25">
                <a href="#contact">
                  Get in touch
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full bg-card/50 backdrop-blur">
                <a href="#projects">View projects</a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-1">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="rounded-full p-2 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{label}</span>
                  </a>
                ))}
              </div>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                {profile.location}
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-linear-to-br from-primary/30 to-accent/30 blur-2xl opacity-60" />
            <div className="relative rounded-2xl border border-border bg-card/90 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">main.go</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-sm">
                <code>
                  {codeLines.map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-6 shrink-0 select-none text-right text-muted-foreground/40 mr-4">{i + 1}</span>
                      <span style={{ paddingLeft: `${line.indent * 1.5}rem` }}>
                        {line.tokens.map(([kind, text], j) => (
                          <span key={j} className={tokenColors[kind]}>
                            {text}
                          </span>
                        ))}
                        {i === codeLines.length - 1 && (
                          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary animate-blink" />
                        )}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-card/80 backdrop-blur px-6 py-5">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-foreground mt-1">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
