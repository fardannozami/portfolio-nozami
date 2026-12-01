import { profile } from "@/lib/profile"
import { Github, Linkedin, Mail, Youtube } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  { label: "YouTube", href: profile.socials.youtube, icon: Youtube },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
]

export function Footer() {
  const currentYear = new Date().getUTCFullYear()

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-foreground">
            <Image src="/ajitama.png" alt="" width={32} height={32} className="h-8 w-8" />
            <span>
              {profile.shortName}
              <span className="text-primary">.dev</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-1">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
              >
                <Icon className="h-4 w-4" />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
