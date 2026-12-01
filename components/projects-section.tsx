import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { profile } from "@/lib/profile"
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Lock } from "lucide-react"

type DemoUsers = Record<
  string,
  {
    email: string
    password: string
  }
>

type Project = {
  title: string
  description: string
  technologies: string[]
  live?: string
  github?: string | null
  demo?: DemoUsers
}

const formatRole = (role: string) =>
  role
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase())

const projects: Project[] = [
  {
    title: "WA Blast Service",
    description:
      "Layanan pengiriman pesan WhatsApp massal (WA Blast) yang dibangun dengan Golang untuk performa tinggi, reliabilitas maksimal, dan integrasi mudah.",
    technologies: ["Golang", "WhatsApp API", "REST API", "PostgreSQL"],
    live: "https://wa.ajitama.dev",
    github: "https://github.com/fardannozami/wa",
  },
  {
    title: "Lapor Bot (Gamification)",
    description:
      "Bot WhatsApp untuk mencatat laporan aktivitas olahraga di dalam grup dengan fitur gamifikasi yang menarik untuk meningkatkan keterlibatan komunitas.",
    technologies: ["Golang", "WhatsApp Bot", "Gamification", "SQLite"],
    live: "",
    github: "https://github.com/fardannozami/lapor-bot",
  },
  {
    title: "Shohibul Quran Bot",
    description:
      "Bot WhatsApp dengan fitur gamifikasi yang dirancang untuk memotivasi pengguna agar lebih semangat dan konsisten dalam tilawah Al-Qur'an.",
    technologies: ["Golang", "WhatsApp Bot", "Gamification", "SQLite"],
    live: "",
    github: "https://github.com/fardannozami/shohibul-quran-bot",
  },
  {
    title: "Ship Management System",
    description:
      "Sistem manajemen kapal berbasis SPA & PWA untuk mengelola operasional kapal, user role kompleks, dan workflow perusahaan pelayaran.",
    technologies: [
      "Laravel 12",
      "Inertia",
      "Vue.js",
      "SPA",
      "PWA",
      "PostgreSQL",
    ],
    live: "https://javaoceanmanagement.cloud",
    github: null,
  },
  {
    title: "Jemput Jodohmu",
    description:
      "Platform matchmaking berbasis web dengan sistem keanggotaan dan manajemen user. Dibangun untuk performa stabil dan deployment sederhana.",
    technologies: ["Laravel 12", "MySQL", "cPanel"],
    live: "https://member.jemputjodohmu.com",
    github: null,
  },
  {
    title: "Claim Management System (Nationwide Scale)",
    description:
      "Sistem klaim berskala nasional untuk distribusi FMCG. Menangani volume klaim tinggi dengan state management yang aman, concurrent processing, dan arsitektur backend yang siap multi-region.",
    technologies: ["Laravel", "PostgreSQL", "REST API", "Concurrency"],
    live: "",
    github: null,
  },

  {
    title: "Medical Equipment Sales & Prospect Management Platform",
    description:
      "Platform manajemen sales dan prospek untuk perusahaan alat kesehatan. Mendukung multi-role user dengan dashboard real-time dan analytics performa penjualan.",
    technologies: ["Laravel", "REST API", "PostgreSQL"],
    live: "",
    github: null,
  },

  {
    title: "Property Sales Prospect Management System",
    description:
      "Sistem backend untuk manajemen prospek dan aktivitas penjualan properti dengan fokus pada performa tinggi, reporting, dan skalabilitas jangka panjang.",

    technologies: ["Laravel", "PostgreSQL", "REST API",],
    live: "",
    github: null,
  },
  // {
  //   title: "Ship Management System",
  //   description:
  //     "Sistem manajemen kapal berbasis SPA & PWA untuk mengelola operasional kapal, user role kompleks, dan workflow perusahaan pelayaran.",
  //   technologies: [
  //     "Laravel 12",
  //     "Inertia",
  //     "Vue.js",
  //     "SPA",
  //     "PWA",
  //     "PostgreSQL",
  //   ],
  //   live: "https://pms.ajitama.dev",
  //   github: null,
  //   demo: {
  //     superAdmin: {
  //       email: "admin@admin.com",
  //       password: "password",
  //     },
  //     companyAdmin: {
  //       email: "admincompany@admin.com",
  //       password: "password",
  //     },
  //     master: {
  //       email: "master@papandayan.com",
  //       password: "password",
  //     },
  //     chiefEngineer: {
  //       email: "ce@papandayan.com",
  //       password: "password",
  //     },
  //     superintendent: {
  //       email: "super@intendent.com",
  //       password: "password",
  //     },
  //   },
  // },
  // {
  //   title: "Malinau Satu Inovasi",
  //   description:
  //     "Portal inovasi daerah dengan sistem admin modern untuk mengelola konten, galeri, dan data inovasi menggunakan admin panel Filament.",
  //   technologies: [
  //     "Laravel 12",
  //     "Inertia",
  //     "Vue.js",
  //     "SPA",
  //     "MySQL",
  //     "Filament v4",
  //   ],
  //   live: "https://masi.ajitama.dev",
  //   github: null,
  //   demo: {
  //     admin: {
  //       email: "admin@admin.com",
  //       password: "password",
  //     },
  //   },
  // },
]

const isOpenSource = (project: Project) => Boolean(project.github)

export function ProjectsSection() {
  return (
    <section className="py-24" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="What I've built"
          title="Featured Projects"
          description="From open-source WhatsApp bots to a nationwide claim system — products I have built and maintained."
        >
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            More on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionHeading>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FolderGit2 className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span className="sr-only">Source code of {project.title}</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span className="sr-only">Live site of {project.title}</span>
                    </a>
                  )}
                  {!project.github && !project.live && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase text-muted-foreground">
                      <Lock className="h-3 w-3" />
                      Private
                    </span>
                  )}
                </div>
              </div>

              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {isOpenSource(project) ? "Open source" : project.live ? "Client project" : "Internal system"}
              </p>
              <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 mb-6 grow text-sm text-muted-foreground leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-primary/80">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.demo && (
                <div className="mt-5 rounded-lg border border-border/70 bg-muted/40 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-foreground">Demo Users</p>
                    <Badge variant="secondary" className="text-[10px] font-mono uppercase">
                      Preview
                    </Badge>
                  </div>
                  <div className="grid gap-3">
                    {Object.entries(project.demo).map(([role, creds]) => (
                      <div key={role} className="rounded-md border border-border/60 bg-background/60 p-3">
                        <p className="text-sm font-medium text-foreground">{formatRole(role)}</p>
                        <p className="text-xs text-muted-foreground">Email: {creds.email}</p>
                        <p className="text-xs text-muted-foreground">Password: {creds.password}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
