import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/lib/profile"
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Lock } from "lucide-react"

type ProjectType = "Open source" | "Client project" | "Internal system"

type Project = {
  title: string
  type: ProjectType
  description: string
  highlights?: string[]
  technologies: string[]
  live?: string
  github?: string
}

const projects: Project[] = [
  {
    title: "Maintenance Management System",
    type: "Client project",
    description:
      "Planned Maintenance System untuk armada kapal Java Ocean: web app untuk administrasi plus aplikasi Windows offline-first untuk crew kapal yang tersinkron otomatis ke server.",
    highlights: [
      "Defect report, tugas PMS, ship requisition, dan sertifikat",
      "Desktop API dengan token per perangkat & sinkronisasi offline",
    ],
    technologies: ["Laravel 12", "Inertia", "Vue.js", "Electron", "PostgreSQL"],
    live: "https://javaoceanmanagement.cloud",
  },
  {
    title: "Lead Management & Sales Distribution API",
    type: "Client project",
    description:
      "REST API untuk manajemen prospek dan distribusi lead penjualan properti, terintegrasi dengan WhatsApp, push notification, dan Google Sheets.",
    highlights: [
      "Routing engine untuk distribusi lead ke tim sales",
      "Queue worker, cache Redis, dan observability Loki + Grafana",
    ],
    technologies: ["Lumen 9", "PostgreSQL", "Redis", "WAHA", "Firebase", "Grafana"],
  },
  {
    title: "JOU Finance System",
    type: "Internal system",
    description:
      "Sistem operasional & keuangan yang menggantikan spreadsheet: alur Quotation → Project → Report → Invoice → Kwitansi dengan perhitungan pajak dan PDF otomatis.",
    highlights: [
      "State machine ketat agar alur kerja tidak bisa dilompati",
      "Database transaction & row-level locking untuk mencegah race condition",
    ],
    technologies: ["Golang", "Gin", "GORM", "PostgreSQL", "Redis", "React"],
  },
  {
    title: "Team Assistant",
    type: "Open source",
    description:
      "Platform standup otomatis berbasis AI yang self-hosted: mengobrol dengan anggota tim lewat WhatsApp, membaca aktivitas GitHub & Figma, dan melewati hari libur nasional.",
    highlights: ["Monorepo Turborepo: API, worker terjadwal, dan dashboard web"],
    technologies: ["TypeScript", "Hono", "BullMQ", "Drizzle ORM", "Redis", "Vue.js"],
    github: "https://github.com/fardannozami/team-assistant",
  },
  {
    title: "Lapor Bot (Gamification)",
    type: "Open source",
    description:
      "Bot WhatsApp untuk mencatat laporan olahraga harian di grup, lengkap dengan streak, leaderboard, season, dan achievement di dashboard web.",
    technologies: ["Golang", "whatsmeow", "SQLite", "Docker"],
    live: "https://lapor-bot.web.id",
    github: "https://github.com/swegrowthid/lapor-bot",
  },
  {
    title: "WA Blast Service",
    type: "Open source",
    description:
      "Layanan pengiriman pesan WhatsApp massal yang dibangun dengan Golang untuk performa tinggi, reliabilitas, dan integrasi mudah lewat REST API.",
    technologies: ["Golang", "WhatsApp API", "REST API", "PostgreSQL"],
    live: "https://wa.ajitama.dev",
    github: "https://github.com/fardannozami/wa",
  },
  {
    title: "Shohibul Quran Bot",
    type: "Open source",
    description:
      "Bot WhatsApp dengan gamifikasi untuk memotivasi anggota grup agar konsisten dalam tilawah Al-Qur'an.",
    technologies: ["Golang", "whatsmeow", "SQLite", "Docker"],
    github: "https://github.com/fardannozami/shohibul-quran-bot",
  },
  {
    title: "Trading Scanner",
    type: "Open source",
    description:
      "Scanner Forex & Gold yang terhubung ke MetaTrader 5, mendeteksi setup Smart Money Concepts multi-timeframe, memberi skor, lalu mengirim alert bertahap beserta screenshot chart.",
    technologies: ["Python", "MetaTrader 5", "Streamlit", "SQLite", "Telegram"],
    github: "https://github.com/fardannozami/trading-scanner",
  },
  {
    title: "Claim Management System",
    type: "Internal system",
    description:
      "Sistem klaim berskala nasional untuk distribusi FMCG. Menangani volume klaim tinggi dengan state management yang aman dan concurrent processing.",
    technologies: ["Laravel", "PostgreSQL", "REST API", "Concurrency"],
  },
  {
    title: "Medical Equipment Sales Platform",
    type: "Internal system",
    description:
      "Platform manajemen sales dan prospek untuk perusahaan alat kesehatan dengan multi-role user, dashboard real-time, dan analytics performa penjualan.",
    technologies: ["Laravel", "REST API", "PostgreSQL"],
  },
  {
    title: "Jemput Jodohmu",
    type: "Client project",
    description:
      "Platform matchmaking berbasis web dengan sistem keanggotaan dan manajemen user, dibangun untuk performa stabil dan deployment sederhana.",
    technologies: ["Laravel 12", "MySQL", "cPanel"],
    live: "https://member.jemputjodohmu.com",
  },
  {
    title: "Basic Nihonggo",
    type: "Open source",
    description:
      "Web belajar bahasa Jepang dasar tanpa database: materi Markdown, quiz, flashcard, dan progress tersimpan di browser.",
    technologies: ["Astro", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/fardannozami/basic-nihonggo",
  },
]

const iconLinkClass =
  "rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"

export function ProjectsSection() {
  return (
    <section className="py-24" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="What I've built"
          title="Featured Projects"
          description="From fleet maintenance and finance systems to open-source WhatsApp bots — products I have built and maintained."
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
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={iconLinkClass}>
                      <Github className="h-4 w-4" />
                      <span className="sr-only">Source code of {project.title}</span>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className={iconLinkClass}>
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

              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{project.type}</p>
              <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.description}</p>

              {project.highlights && (
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-6 font-mono text-xs text-primary/80">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
