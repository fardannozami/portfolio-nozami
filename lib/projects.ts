export type ProjectType = "Open source" | "Client project" | "Internal system" | "Personal project"

export type Project = {
  title: string
  type: ProjectType
  description: string
  technologies: string[]
  live?: string
  github?: string
}

export type FeaturedProject = Project & { image: string; highlights?: string[] }

/** Ditampilkan besar dengan screenshot; item pertama mendapat lebar penuh. */
export const featuredProjects: FeaturedProject[] = [
  {
    title: "Maintenance Management System",
    type: "Client project",
    image: "/projects/maintenance.webp",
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
    title: "Kancil Koding",
    type: "Personal project",
    image: "/projects/kancil-koding.webp",
    description:
      "Lima game puzzle berbahasa Indonesia untuk belajar logika pemrograman: urutan, perulangan, logika dan/atau/bukan, variabel, sampai bilangan biner. Setiap level diuji otomatis sebelum tayang.",
    technologies: ["JavaScript", "HTML", "Vercel"],
    live: "https://kancil-koding.vercel.app",
  },
  {
    title: "TaniTrace",
    type: "Open source",
    image: "/projects/tanitrace.webp",
    description:
      "Pendanaan pertanian transparan di Monad Testnet: dana dikunci di smart contract dan setiap pencairan disetujui investor lewat voting on-chain, dengan bukti tersimpan di IPFS.",
    technologies: ["Solidity", "Foundry", "Next.js", "wagmi", "IPFS", "Gemini"],
    live: "https://www.tanitrace.web.id",
    github: "https://github.com/fardannozami/tani-trace",
  },
  {
    title: "Order Management",
    type: "Open source",
    image: "/projects/order-management.webp",
    description:
      "Aplikasi katalog, pelanggan, dan transaksi penjualan. Validasi dan pengurangan stok berjalan dalam satu database transaction, dan nomor order aman saat request bersamaan.",
    technologies: ["NestJS", "Drizzle ORM", "PostgreSQL", "Vue.js", "Docker"],
    live: "https://order.ajitama.dev",
    github: "https://github.com/fardannozami/order-management",
  },
  {
    title: "Lapor Bot",
    type: "Open source",
    image: "/projects/lapor-bot.webp",
    description:
      "Bot WhatsApp untuk mencatat laporan olahraga harian di grup, lengkap dengan streak, leaderboard, season, side quest, dan achievement di dashboard web.",
    technologies: ["Golang", "whatsmeow", "SQLite", "Docker"],
    live: "https://lapor-bot.web.id",
    github: "https://github.com/swegrowthid/lapor-bot",
  },
]

export const moreProjects: Project[] = [
  {
    title: "brainrot",
    type: "Open source",
    description:
      "CLI yang memutar short video di pojok layar selama coding agent bekerja, lalu menutupnya sendiri saat agent selesai. Mendukung Claude Code, Codex, OpenCode, dan Command Code di Linux, macOS, dan Windows.",
    technologies: ["Golang", "mpv", "yt-dlp"],
    github: "https://github.com/fardannozami/brainrot",
  },
  {
    title: "Jangkar",
    type: "Open source",
    description:
      "Copilot AI untuk regulasi maritim Indonesia, masih tahap awal. Dirancang agar setiap jawaban mengutip pasal dan ayat yang diverifikasi kode deterministik, dan menolak menjawab jika aturannya tidak ada.",
    technologies: ["Golang", "PostgreSQL", "pgvector", "Ollama"],
    github: "https://github.com/fardannozami/jangkar",
  },
  {
    title: "Team Assistant",
    type: "Open source",
    description:
      "Platform standup otomatis berbasis AI yang self-hosted: mengobrol dengan tim lewat WhatsApp, membaca aktivitas GitHub & Figma, mengelola papan kanban, dan melewati hari libur nasional.",
    technologies: ["TypeScript", "Hono", "BullMQ", "Drizzle ORM", "Vue.js"],
    github: "https://github.com/fardannozami/team-assistant",
  },
  {
    title: "JOU Finance System",
    type: "Internal system",
    description:
      "Pengganti spreadsheet untuk alur Quotation → Project → Report → Invoice → Kwitansi, dengan state machine ketat, row-level locking, perhitungan pajak, dan PDF otomatis.",
    technologies: ["Golang", "Gin", "GORM", "PostgreSQL", "Redis", "React"],
  },
  {
    title: "Arunika Sama Karya",
    type: "Client project",
    description:
      "Website company profile untuk penerbitan buku, layanan psikologi, dan event, dengan katalog yang bisa dicari dan panel admin untuk mengelola kontennya.",
    technologies: ["React", "TypeScript", "Supabase"],
  },
  {
    title: "BBMA Oma Ally EA",
    type: "Open source",
    description:
      "Expert Advisor MetaTrader 5 untuk setup reentry BBMA, dalam pengembangan. Dibangun spec-first: setiap transaksi harus bisa ditelusuri ke aturan tertulis, dengan filter berita berdampak tinggi.",
    technologies: ["MQL5", "MetaTrader 5"],
    github: "https://github.com/fardannozami/bbma-oma-ally",
  },
  {
    title: "Shohibul Quran Bot",
    type: "Open source",
    description:
      "Bot WhatsApp dengan gamifikasi agar anggota grup konsisten tilawah Al-Qur'an, termasuk ringkasan tafsir dan tantangan persiapan Ramadhan.",
    technologies: ["Golang", "whatsmeow", "SQLite", "Docker"],
    github: "https://github.com/fardannozami/shohibul-quran-bot",
  },
  {
    title: "Trading Scanner",
    type: "Open source",
    description:
      "Scanner Forex & Gold yang terhubung ke MetaTrader 5, mendeteksi setup Smart Money Concepts multi-timeframe, memberi skor, lalu mengirim alert beserta screenshot chart.",
    technologies: ["Python", "MetaTrader 5", "Streamlit", "SQLite"],
    github: "https://github.com/fardannozami/trading-scanner",
  },
  {
    title: "Lead Management & Sales Distribution API",
    type: "Client project",
    description:
      "REST API distribusi lead penjualan properti dengan routing engine ke tim sales, terintegrasi WhatsApp, push notification, dan Google Sheets.",
    technologies: ["Lumen 9", "PostgreSQL", "Redis", "Firebase", "Grafana"],
  },
  {
    title: "Claim Management System",
    type: "Internal system",
    description:
      "Sistem klaim berskala nasional untuk distribusi FMCG. Menangani volume klaim tinggi dengan state management yang aman dan concurrent processing.",
    technologies: ["Laravel", "PostgreSQL", "REST API"],
  },
  {
    title: "WA Blast Service",
    type: "Open source",
    description:
      "Layanan pengiriman pesan WhatsApp massal dengan Golang yang mudah diintegrasikan lewat REST API.",
    technologies: ["Golang", "REST API", "PostgreSQL"],
    live: "https://wa.ajitama.dev",
    github: "https://github.com/fardannozami/wa",
  },
  {
    title: "Medical Equipment Sales Platform",
    type: "Internal system",
    description:
      "Platform sales dan prospek untuk perusahaan alat kesehatan dengan multi-role user, dashboard real-time, dan analytics performa penjualan.",
    technologies: ["Laravel", "REST API", "PostgreSQL"],
  },
  {
    title: "Jemput Jodohmu",
    type: "Client project",
    description:
      "Platform matchmaking berbasis web dengan sistem keanggotaan dan manajemen user.",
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
