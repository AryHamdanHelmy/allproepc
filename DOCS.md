# Dokumentasi Teknis — Allpro EPC

Dokumen ini merangkum arsitektur dwibahasa (EN/ID), struktur halaman, komponen, konfigurasi SEO, aset, serta catatan teknis (*TODO*) untuk proyek **Allpro EPC**.

---

## 1. Konfigurasi, i18n & SEO Teknis

- **[astro.config.mjs](./astro.config.mjs)**:
  - Mengonfigurasi `site` (`process.env.SITE_URL || 'https://allproepc.com'`).
  - Mengaktifkan `i18n` Astro (`defaultLocale: 'en'`, `locales: ['en', 'id']`, `prefixDefaultLocale: false`).
  - Mengaktifkan `@astrojs/sitemap` dengan konfigurasi `i18n` (`en-US` & `id-ID`) serta filter pengecualian untuk halaman placeholder yang masih berstatus `noindex` (`/about/`, `/projects/`, `/career/`, `/news/` beserta versi `/id/...`).
  - Mengintegrasikan Tailwind CSS v4 melalui `@tailwindcss/vite`.
- **[src/data/site.ts](./src/data/site.ts)**:
  - Menyimpan data terpusat `SITE` dan `SERVICES` dalam format dwibahasa (`en` & `id`), termasuk gambar, ringkasan, daftar kapabilitas, metadata SEO, dan deliverables.
- **[src/i18n/translations.ts](./src/i18n/translations.ts)**:
  - Menyimpan kamus `UI` untuk seluruh teks antarmuka & halaman (`en` dan `id`), serta helper `getLangFromParam`, `getLangFromUrl`, `localizePath`, dan `getStaticLangPaths`.
- **[src/pages/robots.txt.ts](./src/pages/robots.txt.ts)**:
  - Menghasilkan `/robots.txt` saat build menuju `sitemap-index.xml`.
- **[src/layouts/Layout.astro](./src/layouts/Layout.astro)**:
  - Mengatur `<html lang={lang}>`, `<link rel="canonical">`, tag `<link rel="alternate" hreflang="en" / "id" / "x-default">`, meta `robots` (bila `noindex`), Open Graph (`og:locale` + `og:locale:alternate`), Twitter Card, dan JSON-LD Schema.org (`Organization` + `LocalBusiness`, `WebSite`, serta schema per halaman).

---

## 2. Daftar Halaman (`src/pages/[...lang]/`)

Seluruh halaman dirender statis untuk **English** (`/`) dan **Indonesia** (`/id/...`):

| Rute (EN / ID) | File | Indexable | Deskripsi |
| :--- | :--- | :---: | :--- |
| `/` & `/id` | [index.astro](./src/pages/%5B...lang%5D/index.astro) | Ya | Halaman utama (`Hero`, `Profile`, `Business`, `BusinessAreas`, `Contact`, `Client`). |
| `/business` & `/id/business` | [business.astro](./src/pages/%5B...lang%5D/business.astro) | Ya | 4 lini layanan KBLI, navigasi cepat antar bagian, dan tombol *Learn More* ke `/services/[id]`. |
| `/services` & `/id/services` | [services/index.astro](./src/pages/%5B...lang%5D/services/index.astro) | Ya | Direktori seluruh layanan yang terhubung ke halaman detail masing-masing layanan. |
| `/services/[id]` & `/id/services/[id]` | [services/[id].astro](./src/pages/%5B...lang%5D/services/%5Bid%5D.astro) | Ya | Halaman detail statis untuk tiap layanan, *breadcrumb* 3 tingkat, *Other Services*, JSON-LD `Service`, dan CTA ke `/contact`. |
| `/businessareas` & `/id/businessareas` | [businessareas.astro](./src/pages/%5B...lang%5D/businessareas.astro) | Ya | 8 bidang usaha terdaftar (KBLI di NIB) dalam grid bernomor `01`–`08`. |
| `/contact` & `/id/contact` | [contact.astro](./src/pages/%5B...lang%5D/contact.astro) | Ya | Halaman kontak dengan JSON-LD `ContactPage` dan komponen `Contact`. |
| `/about` & `/id/about` | [about.astro](./src/pages/%5B...lang%5D/about.astro) | `noindex` sementara | Profil perusahaan (*Who We Are*, statistik, *Vision & Mission*, *Our Values*) — masih berisi placeholder. |
| `/projects` & `/id/projects` | [projects.astro](./src/pages/%5B...lang%5D/projects.astro) | `noindex` sementara | Portofolio proyek dengan anchor `#oil-gas`, `#power`, `#industries` — masih berisi placeholder. |
| `/career` & `/id/career` | [career.astro](./src/pages/%5B...lang%5D/career.astro) | `noindex` sementara | Daftar lowongan kerja dengan tautan `mailto:` — masih berisi placeholder. |
| `/news` & `/id/news` | [news.astro](./src/pages/%5B...lang%5D/news.astro) | `noindex` sementara | Berita & pengumuman terurut tanggal terbaru — masih berisi placeholder. |

---

## 3. Daftar Komponen (`src/components/`)

| Komponen | Peran & Detail |
| :--- | :--- |
| [Navbar.astro](./src/components/Navbar.astro) | Header *sticky* dengan logo `/AllProLogo.png`, navigasi terlokalisasi, *active state* termasuk `/services/*` di bawah menu *Business*, serta **switch bahasa `EN` / `ID`** (dropdown di tombol kanan desktop & toggle/pilihan di mobile). |
| [Hero.astro](./src/components/Hero.astro) | Hero utama menggunakan `<Image />` Astro (`webp`, `fetchpriority="high"`, `loading="eager"`) sebagai elemen LCP, dan satu `<h1>` utama. |
| [PageHeader.astro](./src/components/PageHeader.astro) | Header halaman internal dengan *breadcrumb* multi-level terlokalisasi, gambar latar WebP (`fetchpriority="high"`), dan JSON-LD `BreadcrumbList`. |
| [Profile.astro](./src/components/Profile.astro) | Ringkasan profil Allpro EPC dwibahasa dengan `<Image />` WebP (`loading="lazy"`) dan tautan ke `/about` / `/id/about`. |
| [Business.astro](./src/components/Business.astro) | Carousel *Our Businesses* memakai heading `<h2>`, `<Image />` WebP untuk `/piping.jpeg` & `/enginer.jpg`, serta anchor ke `/business#...` sesuai bahasa aktif. |
| [BusinessAreas.astro](./src/components/BusinessAreas.astro) | Bagian *Business Areas* (`Oil & Gas`, `Power`, `Industrial`) dwibahasa yang menautkan ke `/projects#oil-gas`, `#power`, `#industries`, dan `/businessareas`. |
| [Contact.astro](./src/components/Contact.astro) | Informasi kontak terpusat dari `SITE.contact` dan formulir kontak dwibahasa. |
| [Client.astro](./src/components/Client.astro) | Marquee horizontal beranimasi (*Our Clients* / *Klien Kami*) dengan `alt` nama klien dan dimensi eksplisit. |
| [Footer.astro](./src/components/Footer.astro) | Footer dwibahasa yang mengambil daftar layanan dan kontak dari `src/data/site.ts`. |

---

## 4. Aset (`src/assets/` & `public/`)

- **`src/assets/`** (dioptimasi otomatis ke WebP saat build via `astro:assets`):
  - `bg-hero.jpg`, `enginer.jpg`, `piping.jpeg` (terkompresi hingga ~17–22 KB WebP saat build)
- **`public/`**:
  - `AllProLogo.png`, `bg-hero.jpg` (untuk OG image & Schema.org), `enginer.jpg`, `piping.jpeg`
  - Logo klien: `ClientDetech.png`, `ClientGuntner.png`, `ClientKensa.png`, `ClientLadang.png`, `ClientRetina.png`, `ClientTKG.png`
  - Favicon: `favicon.ico`, `favicon.svg`

---

## 5. Checklist Sebelum Rilis Produksi

1. **Set domain produksi**: Ubah `https://allproepc.com` di [astro.config.mjs](./astro.config.mjs) dan [src/data/site.ts](./src/data/site.ts) (atau atur env `SITE_URL`).
2. **Isi konten asli & aktifkan indexing**: Ganti data placeholder EN & ID di [src/i18n/translations.ts](./src/i18n/translations.ts) untuk `about`, `projects`, `career`, dan `news`, lalu hapus `noindex={true}` pada file `.astro` terkait serta keluarkan path-nya dari `noindexPaths` di `astro.config.mjs`.
3. **Lengkapi foto per layanan**: Ganti `enginerImg` untuk layanan selain *Pipe & Pipe Fittings* di [src/data/site.ts](./src/data/site.ts).
4. **Aktifkan form kontak & email bisnis**: Isi `formAction` di [Contact.astro](./src/components/Contact.astro) dan pertimbangkan memakai email domain perusahaan di `src/data/site.ts`.
