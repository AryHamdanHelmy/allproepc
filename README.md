# Allpro EPC — Company Profile Website

Website profil perusahaan untuk **Allpro EPC**, yang bergerak di bidang manufaktur pipa & *pipe fittings*, konstruksi sipil (migas, kelistrikan, pengolahan limbah, telekomunikasi, dan pengerukan), *commissioning* & QA/QC, serta instalasi pemanas dan panas bumi (*geothermal*).

Dibangun menggunakan **Astro** dan **Tailwind CSS v4**.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) (`^7.4.12`)
- **Integrations**: `@astrojs/sitemap`
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`^4.3.5`) via `@tailwindcss/vite`
- **Language**: TypeScript / Astro (`astro/tsconfigs/strict`)
- **Runtime**: Node.js `>= 22.23.4`

## Struktur Proyek

```text
allproepc/
├── public/                 # Aset statis publik (logo, OG image fallback, logo klien, favicon)
├── src/
│   ├── assets/             # Gambar yang dioptimasi otomatis oleh Astro (WebP & responsive srcset)
│   ├── components/         # Komponen UI Astro (Navbar, Hero, Profile, Business, BusinessAreas, Contact, Client, Footer, PageHeader)
│   ├── data/
│   │   └── site.ts         # Data terpusat situs, kontak, dan layanan (single source of truth)
│   ├── layouts/
│   │   └── Layout.astro    # Layout dasar HTML, SEO meta tags, Open Graph, canonical, dan JSON-LD Schema.org
│   ├── pages/
│   │   ├── services/
│   │   │   ├── index.astro     # Halaman direktori layanan (/services)
│   │   │   └── [id].astro      # Halaman detail tiap layanan (/services/*)
│   │   ├── index.astro         # Halaman utama (/)
│   │   ├── about.astro         # Halaman profil perusahaan (/about)
│   │   ├── business.astro      # Halaman layanan bisnis (/business)
│   │   ├── businessareas.astro # Halaman bidang usaha KBLI (/businessareas)
│   │   ├── projects.astro      # Halaman daftar proyek (/projects)
│   │   ├── career.astro        # Halaman lowongan kerja (/career)
│   │   ├── news.astro          # Halaman berita & pengumuman (/news)
│   │   ├── contact.astro       # Halaman kontak (/contact)
│   │   └── robots.txt.ts       # Generator robots.txt dinamis menuju sitemap-index.xml
│   └── styles/
│       └── global.css      # Entrypoint Tailwind CSS
├── AGENTS.md               # Panduan agent & referensi dokumentasi Astro
├── DOCS.md                 # Dokumentasi teknis komponen, rute, SEO, aset, dan catatan pengembangan
├── astro.config.mjs        # Konfigurasi Astro, domain site, sitemap, & plugin Vite Tailwind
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
   Akses situs secara lokal di `http://localhost:4321`.

4. **Build untuk produksi** (opsional set `SITE_URL` jika domain berbeda dari default):
   ```sh
   npm run build
   ```
   Hasil build statis (termasuk `sitemap-index.xml`, `robots.txt`, dan gambar WebP teroptimasi) akan disimpan di direktori `./dist/`.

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

## Halaman yang Tersedia

- `/` — Beranda (`Hero`, `Profile`, `Business`, `BusinessAreas`, `Contact`, `Client`)
- `/about` — *About Us* (*Who We Are*, statistik perusahaan, visi & misi, dan *Our Values*)
- `/business` — *Business* (Lini layanan: *Pipe & Pipe Fittings*, *Construction*, *Commissioning, QA & QC*, dan *Heating & Geothermal Installation*)
- `/services` — *Services* (Direktori layanan lengkap yang terhubung ke halaman detail tiap layanan)
- `/services/[id]` — Halaman detail layanan (`/services/pipe-manufacturing`, `/services/construction`, `/services/commissioning`, `/services/installation`)
- `/businessareas` — *Business Areas* (8 bidang usaha terdaftar berdasarkan KBLI pada NIB)
- `/projects` — *Projects* (Portofolio proyek perusahaan dengan anchor `#oil-gas`, `#power`, `#industries`)
- `/career` — *Career* (Daftar lowongan kerja dan pengajuan lamaran via email)
- `/news` — *News* (Berita dan pengumuman terbaru, terurut dari tanggal terbaru)
- `/contact` — *Contact* (Informasi kontak dan formulir pesan)

## Kontak Perusahaan (Konfigurasi Saat Ini)

- **Alamat**: Bizpoint Blok Istanbul Nomor 5, Desa/Kelurahan Sukamulya, Kec. Cikupa, Kab. Tangerang, Banten, Kode Pos 15710, Indonesia
- **Telepon**: `+62816849705`
- **Email**: `info.allproepc@gmail.com`

## Dokumentasi Lanjutan

Lihat [DOCS.md](./DOCS.md) untuk rincian arsitektur komponen, konfigurasi SEO, daftar aset, serta catatan *TODO* sebelum rilis produksi.
