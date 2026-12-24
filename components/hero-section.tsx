import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { ArrowDown, Github, Linkedin, Mail, MapPin, Youtube } from "lucide-react"
import Image from "next/image"

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  { label: "YouTube", href: profile.socials.youtube, icon: Youtube },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
]

const shots = [
  { src: "/projects/tanitrace.webp", alt: "TaniTrace landing page", className: "right-0 top-0 w-[68%] rotate-3" },
  {
    src: "/projects/maintenance.webp",
    alt: "Java Ocean fleet management landing page",
    className: "left-0 top-[24%] w-[76%] -rotate-3",
  },
  {
    src: "/projects/kancil-koding.webp",
    alt: "Kancil Koding game menu",
    className: "bottom-0 right-[3%] w-[56%] rotate-2",
  },
]

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-brand pt-16 text-brand-foreground" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            {profile.availability}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl xl:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-2xl font-semibold text-balance sm:text-3xl">
            {profile.role} who ships reliable systems.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-muted text-pretty">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-accent px-6 text-base font-semibold text-accent-foreground hover:bg-white"
            >
              <a href="#projects">
                View projects
                <ArrowDown className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full border border-white/50 bg-transparent px-6 text-base font-semibold text-white hover:bg-white hover:text-brand"
            >
              <a href="#contact">Get in touch</a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-brand-muted">
            <div className="-ml-3 flex items-center">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="rounded-full p-3 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
            <span className="flex items-center gap-1.5 text-sm">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="relative aspect-[1/0.92] w-full lg:w-[112%]">
          {shots.map((shot) => (
            <div
              key={shot.src}
              className={`absolute overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl shadow-black/40 ${shot.className}`}
            >
              <Image src={shot.src} alt={shot.alt} width={1280} height={800} className="h-auto w-full" priority />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-accent text-accent-foreground">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-sm font-medium sm:text-base">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
