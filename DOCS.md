# Dokumentasi Teknis — Allpro EPC

Dokumen ini merangkum struktur halaman, komponen, konfigurasi SEO, aset, serta catatan teknis (*TODO*) untuk proyek **Allpro EPC**.

---

## 1. Konfigurasi, Data & SEO Teknis

- **[astro.config.mjs](./astro.config.mjs)**:
  - Mengonfigurasi `site` (menggunakan `process.env.SITE_URL || 'https://allproepc.com'`).
  - Mengaktifkan `@astrojs/sitemap` dengan filter pengecualian untuk halaman placeholder yang masih berstatus `noindex` (`/about/`, `/projects/`, `/career/`, `/news/`).
  - Mengintegrasikan Tailwind CSS v4 melalui `@tailwindcss/vite`.
- **[src/data/site.ts](./src/data/site.ts)**:
  - Menyimpan data terpusat `SITE` (nama, URL, deskripsi default, kontak, alamat terstruktur) dan `SERVICES` (4 layanan KBLI beserta `seoTitle`, `seoDescription`, `overview`, dan `deliverables`).
- **[src/pages/robots.txt.ts](./src/pages/robots.txt.ts)**:
  - Menghasilkan `/robots.txt` saat build dengan directive `Allow: /` dan lokasi `sitemap-index.xml` yang mengikuti `site` di `astro.config.mjs`.
- **[src/layouts/Layout.astro](./src/layouts/Layout.astro)**:
  - Props: `title`, `description?`, `image?`, `type?`, `noindex?`, `schema?`.
  - Menyertakan `<link rel="canonical">`, meta `robots` (bila `noindex`), Open Graph (`og:*`), Twitter Card (`twitter:*`), serta JSON-LD Schema.org untuk `Organization` + `LocalBusiness`, `WebSite`, dan schema tambahan per halaman.
- **[tsconfig.json](./tsconfig.json)** & **[src/styles/global.css](./src/styles/global.css)**:
  - Menggunakan preset `astro/tsconfigs/strict` dan `@import "tailwindcss";`.

---

## 2. Daftar Halaman (`src/pages/`)

| Rute | File | Indexable | Deskripsi |
| :--- | :--- | :---: | :--- |
| `/` | [src/pages/index.astro](./src/pages/index.astro) | Ya | Halaman utama (`Hero`, `Profile`, `Business`, `BusinessAreas`, `Contact`, `Client`) dengan metadata ber-keyword dan hero LCP teroptimasi. |
| `/business` | [src/pages/business.astro](./src/pages/business.astro) | Ya | 4 lini layanan KBLI (`#pipe-manufacturing`, `#construction`, `#commissioning`, `#installation`), navigasi cepat antar bagian, dan tombol *Learn More* ke `/services/[id]`. |
| `/services` | [src/pages/services/index.astro](./src/pages/services/index.astro) | Ya | Direktori seluruh layanan yang terhubung ke halaman detail masing-masing layanan. |
| `/services/[id]` | [src/pages/services/[id].astro](./src/pages/services/%5Bid%5D.astro) | Ya | Halaman detail statis untuk tiap layanan (`getStaticPaths()`), breadcrumb `Home / Business / {title}`, navigasi *Other Services*, JSON-LD `Service`, dan CTA ke `/contact`. |
| `/businessareas` | [src/pages/businessareas.astro](./src/pages/businessareas.astro) | Ya | 8 bidang usaha terdaftar (KBLI di NIB) dalam grid bernomor `01`–`08`. |
| `/contact` | [src/pages/contact.astro](./src/pages/contact.astro) | Ya | Halaman kontak dengan JSON-LD `ContactPage` dan komponen `Contact`. |
| `/about` | [src/pages/about.astro](./src/pages/about.astro) | `noindex` sementara | Profil perusahaan (*Who We Are*, statistik, *Vision & Mission*, *Our Values*) — masih berisi placeholder. |
| `/projects` | [src/pages/projects.astro](./src/pages/projects.astro) | `noindex` sementara | Portofolio proyek dengan anchor `#oil-gas`, `#power`, `#industries` — masih berisi placeholder. |
| `/career` | [src/pages/career.astro](./src/pages/career.astro) | `noindex` sementara | Daftar lowongan kerja dengan tautan `mailto:` — masih berisi placeholder. |
| `/news` | [src/pages/news.astro](./src/pages/news.astro) | `noindex` sementara | Berita & pengumuman terurut tanggal terbaru — masih berisi placeholder. |

---

## 3. Daftar Komponen (`src/components/`)

| Komponen | Peran & Detail |
| :--- | :--- |
| [Navbar.astro](./src/components/Navbar.astro) | Header *sticky* dengan logo `/AllProLogo.png` (`width`/`height` eksplisit), 8 tautan navigasi desktop, tombol `EN`, dan menu mobile (`#mobile-menu`). |
| [Hero.astro](./src/components/Hero.astro) | Hero utama menggunakan `<Image />` Astro (`webp`, `widths={[640, 1280, 1920]}`, `fetchpriority="high"`, `loading="eager"`) sebagai elemen LCP, dan satu `<h1>` utama. |
| [PageHeader.astro](./src/components/PageHeader.astro) | Header halaman internal dengan *breadcrumb*, gambar latar WebP (`fetchpriority="high"`), dan JSON-LD `BreadcrumbList` otomatis. |
| [Profile.astro](./src/components/Profile.astro) | Ringkasan profil Allpro EPC dengan `<Image />` WebP (`loading="lazy"`) dan tautan ke `/about`. |
| [Business.astro](./src/components/Business.astro) | Carousel *Our Businesses* memakai heading `<h2>` (menghindari duplikasi `<h1>` di `/`), `<Image />` WebP untuk `/piping.jpeg` & `/enginer.jpg`, serta anchor ke `/business#...`. |
| [BusinessAreas.astro](./src/components/BusinessAreas.astro) | Bagian *Business Areas* (`Oil & Gas`, `Power`, `Industrial`) dalam bahasa Inggris yang konsisten dengan `<html lang="en">`, menautkan ke `/projects#oil-gas`, `/projects#power`, `/projects#industries`, dan `/businessareas`. |
| [Contact.astro](./src/components/Contact.astro) | Mengambil informasi kontak dari `SITE.contact` di `src/data/site.ts` dan menampilkan formulir kontak. |
| [Client.astro](./src/components/Client.astro) | Marquee horizontal beranimasi (*Our Clients*) dengan `alt` nama klien (`Kensa`, `Ladang`, `Guntner`, `Detech`, `TKG`, `Retina`) dan dimensi eksplisit. |
| [Footer.astro](./src/components/Footer.astro) | Menggunakan `SITE.contact` dan `SERVICES` dari `src/data/site.ts` agar tautan layanan dan informasi kontak selalu sinkron. |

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

1. **Set domain produksi**: Ubah `https://allproepc.com` di [astro.config.mjs](./astro.config.mjs) dan [src/data/site.ts](./src/data/site.ts) (atau atur env `SITE_URL`) sesuai domain asli Anda.
2. **Isi konten asli & aktifkan indexing**: Ganti data placeholder di `about.astro`, `projects.astro`, `career.astro`, dan `news.astro`, lalu hapus `noindex={true}` pada halaman tersebut serta keluarkan path-nya dari `noindexPaths` di `astro.config.mjs`.
3. **Lengkapi foto per layanan**: Ganti foto placeholder `/enginer.jpg` untuk layanan selain *Pipe & Pipe Fittings* di `business.astro` dan `services/[id].astro`.
4. **Aktifkan form kontak & email bisnis**: Isi `formAction` di [Contact.astro](./src/components/Contact.astro) dan pertimbangkan memakai email domain perusahaan di `src/data/site.ts`.
