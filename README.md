# Portfolio Nozami

Portfolio dan blog pribadi **Fardan Nozami Ajitama** — Backend Developer dengan pengalaman 4+ tahun di Laravel, Golang, Node.js, PostgreSQL, dan MySQL. Dibangun dengan Next.js App Router, Tailwind CSS, dan shadcn/ui.

## Fitur

- Halaman beranda dengan bagian about, skills, experience, projects, dan contact
- Blog dengan daftar artikel, pagination, tag, series, serta halaman detail artikel pada rute `/[slug]`
- Markdown renderer bawaan untuk judul, daftar, tabel, dan kode
- Sinkronisasi artikel dari Hashnode ke Vercel Blob melalui webhook
- Dark/light theme, metadata SEO dan Open Graph, serta Vercel Analytics

## Teknologi

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui, Radix UI, next-themes
- **Blog:** Hashnode GraphQL API, Vercel Blob, `date-fns`
- **Lainnya:** Vercel Analytics, ESLint, Prettier

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru.

```bash
git clone https://github.com/fardannozami/portfolio-nozami.git
cd portfolio-nozami
npm install
cp .env.example .env.local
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

## Konfigurasi lingkungan

Isi variabel berikut di `.env.local` (atau sebagai environment variable di platform deployment):

| Variabel                | Fungsi                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------- |
| `HASHNODE_HOST`         | Host publikasi Hashnode, misalnya `ajitama.hashnode.dev`                                 |
| `HASHNODE_WEBHOOK_SECRET` | Rahasia untuk memverifikasi request webhook Hashnode                                  |
| `BLOB_BASE_URL`         | URL publik Vercel Blob yang berisi `posts.json`, dibaca oleh halaman blog               |
| `BLOB_READ_WRITE_TOKEN` | Token untuk menulis `posts.json` ke Vercel Blob (disediakan oleh integrasi Vercel Blob) |

Jangan commit file `.env.local` atau nilai rahasia ke repository.

## Cara kerja blog

Artikel tidak disimpan di repository, melainkan sebagai `posts.json` di Vercel Blob:

1. Halaman `/blog` dan `/[slug]` membaca artikel dari `BLOB_BASE_URL/posts.json` (`lib/storage.ts`, `lib/blog.ts`).
2. Ketika artikel diterbitkan atau diperbarui di Hashnode, Hashnode mengirim POST ke `/api/hashnode-webhook`.
3. Endpoint tersebut memverifikasi signature (`x-hashnode-signature`, HMAC-SHA256, atau header legacy `x-hashnode-secret`), mengambil artikel terbaru dari GraphQL API Hashnode, menggabungkannya dengan data lama berdasarkan `slug`, lalu menyimpan hasilnya kembali ke Blob.
4. Halaman artikel direvalidasi setiap 3600 detik.

Tautan lama `/blog/:slug` otomatis dialihkan ke `/:slug`.

## Struktur proyek

```text
app/
  api/hashnode-webhook/   Endpoint webhook sinkronisasi Hashnode
  blog/                   Halaman daftar artikel
  [slug]/                 Halaman detail artikel
  layout.tsx              Layout root, theme, metadata, analytics
  page.tsx                Beranda
components/
  ui/                     Komponen shadcn/ui
  *-section.tsx           Bagian-bagian halaman beranda
  section-heading.tsx     Judul section yang dipakai bersama
hooks/                    Hook utilitas
lib/
  blog.ts                 Akses artikel dari Blob
  blog-data.ts            Query GraphQL Hashnode dan tipe BlogPost
  projects.ts             Data proyek yang tampil di beranda (unggulan dan lainnya)
  storage.ts              Baca/tulis posts.json di Vercel Blob
  profile.ts              Data profil (nama, ringkasan, kontak, statistik) yang dipakai di beranda
styles/                   Styling tambahan
public/                   Gambar, ikon, dan aset statis
```

## Deployment

Proyek ini siap dideploy ke Vercel: import repository, tambahkan environment variable di atas, dan hubungkan Vercel Blob. Setelah deploy, daftarkan URL webhook `https://<domain>/api/hashnode-webhook` beserta secret-nya di pengaturan publikasi Hashnode.
