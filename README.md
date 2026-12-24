# Portfolio Nozami

Portfolio dan blog pribadi **Fardan Nozami Ajitama** — Backend Developer dengan pengalaman 4+ tahun di Laravel, Golang, Node.js, PostgreSQL, dan MySQL. Dibangun dengan Next.js App Router, Tailwind CSS, dan shadcn/ui.

## Fitur

- Halaman beranda dengan bagian about, skills, experience, projects, dan contact
- Blog dengan daftar artikel, pagination, tag, series, serta halaman detail artikel pada rute `/[slug]`
- Artikel ditulis sebagai Markdown di repository dan ikut ter-build bersama situs
- Dark/light theme, metadata SEO dan Open Graph, serta Vercel Analytics

## Teknologi

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui, Radix UI, next-themes
- **Blog:** Markdown di `content/posts`, `gray-matter`, `react-markdown`, `remark-gfm`
- **Lainnya:** Vercel Analytics, ESLint, Prettier

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru.

```bash
git clone https://github.com/fardannozami/portfolio-nozami.git
cd portfolio-nozami
npm install
npm run dev
```

Buka `http://localhost:3000`.

### Script

| Perintah        | Fungsi                          |
| --------------- | ------------------------------- |
| `npm run dev`   | Menjalankan server pengembangan |
| `npm run build` | Build produksi                  |
| `npm run start` | Menjalankan hasil build         |
| `npm run lint`  | Menjalankan ESLint              |

## Menulis artikel

Buat file `content/posts/<slug>.md`. Nama file menjadi URL artikel (`/<slug>`).

```markdown
---
title: "Judul artikel"
date: 2026-12-24
excerpt: "Ringkasan satu atau dua kalimat untuk daftar artikel dan SEO."
tags: ["Golang", "PostgreSQL"]
series: "Nama Seri"
cover: /blog/<slug>.webp
---

Isi artikel dalam Markdown (GFM).
```

- `title`, `date`, dan `excerpt` wajib. Build gagal jika salah satunya kosong atau salah format.
- `tags`, `series`, dan `cover` opsional. Artikel dengan `series` yang sama otomatis saling terhubung, urut tanggal.
- Simpan gambar di `public/blog/`.
- Commit dan push ke `main` untuk menerbitkan.

Jika artikel diposting ulang ke Hashnode atau platform lain, isi canonical URL dengan `https://www.ajitama.dev/<slug>`.

Tautan lama `/blog/:slug` otomatis dialihkan ke `/:slug`.

## Struktur proyek

```text
app/
  blog/                   Halaman daftar artikel
  [slug]/                 Halaman detail artikel
  layout.tsx              Layout root, theme, metadata, analytics
  page.tsx                Beranda
content/
  posts/                  Artikel blog (Markdown)
components/
  ui/                     Komponen shadcn/ui
  *-section.tsx           Bagian-bagian halaman beranda
  section-heading.tsx     Judul section yang dipakai bersama
hooks/                    Hook utilitas
lib/
  blog.ts                 Baca dan validasi artikel dari content/posts
  projects.ts             Data proyek yang tampil di beranda (unggulan dan lainnya)
  profile.ts              Data profil (nama, ringkasan, kontak) yang dipakai di beranda
styles/                   Styling tambahan
public/                   Gambar, ikon, dan aset statis
```

## Deployment

Import repository ke Vercel. Tidak ada environment variable yang wajib diisi.
