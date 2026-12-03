# Allpro EPC — Company Profile Website

Website profil perusahaan dwibahasa (**English** & **Bahasa Indonesia**) untuk **Allpro EPC**, yang bergerak di bidang manufaktur pipa & *pipe fittings*, konstruksi sipil (migas, kelistrikan, pengolahan limbah, telekomunikasi, dan pengerukan), *commissioning* & QA/QC, serta instalasi pemanas dan panas bumi (*geothermal*).

Dibangun menggunakan **Astro** (i18n routing) dan **Tailwind CSS v4**.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) (`^7.4.12`) dengan i18n routing (`en` default `/`, `id` `/id/...`)
- **Integrations**: `@astrojs/sitemap` (dengan `xhtml:link hreflang` alternates)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`^4.3.5`) via `@tailwindcss/vite`
- **Language**: TypeScript / Astro (`astro/tsconfigs/strict`)
- **Runtime**: Node.js `>= 22.23.4`

## Struktur Proyek

```text
allproepc/
├── public/                 # Aset statis publik (logo, OG image fallback, logo klien, favicon)
├── src/
│   ├── assets/             # Gambar yang dioptimasi otomatis oleh Astro (WebP & responsive srcset)
│   ├── components/         # Komponen UI Astro dwibahasa (Navbar dengan switch EN/ID, Hero, Profile, Business, BusinessAreas, Contact, Client, Footer, PageHeader)
│   ├── data/
│   │   └── site.ts         # Data terpusat situs, kontak, dan layanan (EN & ID)
│   ├── i18n/
│   │   └── translations.ts # Kamus terjemahan EN/ID dan helper routing lokal (localizePath)
│   ├── layouts/
│   │   └── Layout.astro    # Layout dasar HTML, SEO meta tags, Open Graph, canonical, hreflang, dan JSON-LD Schema.org
│   ├── pages/
│   │   ├── [...lang]/
│   │   │   ├── services/
│   │   │   │   ├── index.astro     # Direktori layanan (/services & /id/services)
│   │   │   │   └── [id].astro      # Detail tiap layanan (/services/* & /id/services/*)
│   │   │   ├── index.astro         # Halaman utama (/ & /id)
│   │   │   ├── about.astro         # Profil perusahaan (/about & /id/about)
│   │   │   ├── business.astro      # Lini layanan bisnis (/business & /id/business)
│   │   │   ├── businessareas.astro # Bidang usaha KBLI (/businessareas & /id/businessareas)
│   │   │   ├── projects.astro      # Daftar proyek (/projects & /id/projects)
│   │   │   ├── career.astro        # Lowongan kerja (/career & /id/career)
│   │   │   ├── news.astro          # Berita & pengumuman (/news & /id/news)
│   │   │   └── contact.astro       # Halaman kontak (/contact & /id/contact)
│   │   └── robots.txt.ts           # Generator robots.txt dinamis menuju sitemap-index.xml
│   └── styles/
│       └── global.css      # Entrypoint Tailwind CSS
├── AGENTS.md               # Panduan agent & referensi dokumentasi Astro
├── DOCS.md                 # Dokumentasi teknis komponen, rute, i18n, SEO, aset, dan catatan pengembangan
├── astro.config.mjs        # Konfigurasi Astro, i18n, domain site, sitemap, & plugin Vite Tailwind
├── package.json            # Metadata proyek, dependencies, dan skrip npm
└── tsconfig.json           # Konfigurasi TypeScript
```

## Prasyarat

- **Node.js** versi `22.23.4` atau lebih baru
- **npm** (bawaan Node.js)

## Instalasi & Menjalankan Lokal

1. **Clone repositori** (jika belum):
   ```sh
   git clone https://github.com/AryHamdanHelmy/allproepc.git
   cd allproepc
   ```

2. **Install dependencies**:
   ```sh
   npm install
   ```

3. **Jalankan development server**:
   ```sh
   npm run dev
   ```
   Akses situs secara lokal di `http://localhost:4321` (English) atau `http://localhost:4321/id` (Bahasa Indonesia).

4. **Build untuk produksi** (opsional set `SITE_URL` jika domain berbeda dari default):
   ```sh
   npm run build
   ```
   Hasil build statis (26 halaman EN/ID, `sitemap-index.xml`, `robots.txt`, dan gambar WebP teroptimasi) akan disimpan di direktori `./dist/`.

5. **Preview hasil build produksi**:
   ```sh
   npm run preview
   ```

## Daftar Perintah

| Perintah | Fungsi |
| :--- | :--- |
| `npm install` | Menginstal seluruh dependensi proyek |
| `npm run dev` | Menjalankan server pengembangan lokal (`localhost:4321`) |
| `npm run build` | Mem-build situs produksi ke folder `./dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil build `./dist/` |
| `npm run astro ...` | Menjalankan CLI Astro (mis. `astro check`, `astro add`) |

## Halaman yang Tersedia (`/` = EN, `/id/...` = ID)

- `/` & `/id` — Beranda (`Hero`, `Profile`, `Business`, `BusinessAreas`, `Contact`, `Client`)
- `/about` & `/id/about` — *About Us* / *Tentang Kami*
- `/business` & `/id/business` — *Business* / *Bisnis*
- `/services` & `/id/services` — Direktori semua layanan
- `/services/[id]` & `/id/services/[id]` — Detail layanan (`pipe-manufacturing`, `construction`, `commissioning`, `installation`)
- `/businessareas` & `/id/businessareas` — 8 bidang usaha terdaftar berdasarkan KBLI pada NIB
- `/projects` & `/id/projects` — Portofolio proyek perusahaan (`#oil-gas`, `#power`, `#industries`)
- `/career` & `/id/career` — Lowongan kerja dan pengajuan lamaran via email
- `/news` & `/id/news` — Berita dan pengumuman terbaru
- `/contact` & `/id/contact` — Informasi kontak dan formulir pesan

## Kontak Perusahaan (Konfigurasi Saat Ini)

- **Alamat**: Bizpoint Blok Istanbul Nomor 5, Desa/Kelurahan Sukamulya, Kec. Cikupa, Kab. Tangerang, Banten, Kode Pos 15710, Indonesia
- **Telepon**: `+62816849705`
- **Email**: `info.allproepc@gmail.com`

## Dokumentasi Lanjutan

Lihat [DOCS.md](./DOCS.md) untuk rincian arsitektur i18n, komponen, konfigurasi SEO, daftar aset, serta catatan *TODO* sebelum rilis produksi.
