import type { Lang } from "../data/site";

export const DEFAULT_LANG: Lang = "en";
export const SUPPORTED_LANGS: Lang[] = ["en", "id"];

export function getLangFromParam(param?: string): Lang {
  return param === "id" ? "id" : "en";
}

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  return firstSegment === "id" ? "id" : "en";
}

/**
 * Prefix a root-relative path with `/id` when lang is `"id"`, preserving hash/query.
 */
export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith("/")) return path;
  const match = path.match(/^([^?#]*)(.*)$/);
  const cleanPath = (match?.[1] || "/").replace(/\/+$/, "") || "/";
  const suffix = match?.[2] || "";

  const withoutLocale =
    cleanPath === "/id"
      ? "/"
      : cleanPath.startsWith("/id/")
        ? cleanPath.slice(3)
        : cleanPath;

  if (lang === "id") {
    return `${withoutLocale === "/" ? "/id" : `/id${withoutLocale}`}${suffix}`;
  }
  return `${withoutLocale}${suffix}`;
}

export function getStaticLangPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: "id" } }];
}

export const UI = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      business: "Business",
      businessareas: "Business Areas",
      projects: "Projects",
      career: "Career",
      news: "News",
      contact: "Contact",
      openMenu: "Open menu",
      switchLabel: "Switch language",
    },
    hero: {
      eyebrow: "Welcome to Allpro EPC International",
      title: "Innovative Engineering Solutions",
      imageAlt: "Allpro EPC industrial engineering and construction site",
      ctaLabel: "Get Started",
    },
    profile: {
      srTitle: "About Allpro EPC",
      imageAlt: "Allpro EPC engineering team on site",
      lead: "Allpro EPC delivers pipe manufacturing, civil construction, commissioning, and installation services for industrial and energy projects, with a focus on safety and quality.",
      bodyStart: "Our company is committed to providing top-notch",
      highlight1: "pipe manufacturing, construction, commissioning, and installation services",
      bodyMid: ", including QA/QC support, to our clients in the",
      highlight2: "oil and gas, power, and industrial sectors",
      bodyEnd: ".",
      ctaLabel: "Learn More",
    },
    businessSection: {
      title: "Our Businesses",
      viewMoreCard: "view more →",
      viewMore: "View More",
    },
    businessAreasSection: {
      title: "Business Areas",
      viewMore: "View More",
      sectors: [
        {
          title: "Oil & Gas",
          description:
            "Civil construction for oil and gas facilities, supported by commissioning, QA/QC, and pipe and fittings manufacturing.",
          links: [
            { label: "Civil construction", href: "/projects#oil-gas" },
            { label: "Pipe & fittings", href: "/projects#oil-gas" },
          ],
        },
        {
          title: "Power",
          description:
            "Electrical civil construction and geothermal installation for energy and industrial needs.",
          links: [
            { label: "Geothermal installation", href: "/projects#power" },
            { label: "Electrical civil works", href: "/projects#power" },
          ],
        },
        {
          title: "Industrial",
          description:
            "Pipe manufacturing, commissioning with QA/QC, and civil construction for factories and industrial estates.",
          links: [
            { label: "Plant & manufacturing", href: "/projects#industries" },
            { label: "Commissioning & QA/QC", href: "/projects#industries" },
          ],
        },
      ],
    },
    contactSection: {
      title: "Get in Touch",
      subtitle:
        "Have a project or a question? Send us a message and our team will get back to you.",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      hoursLabel: "Working Hours",
      form: {
        name: "Full Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@company.com",
        phone: "Phone",
        phonePlaceholder: "+62 ...",
        subject: "Subject",
        subjectPlaceholder: "How can we help?",
        message: "Message",
        messagePlaceholder: "Tell us about your project",
        submit: "Send Message",
      },
    },
    clients: {
      title: "Our Clients",
    },
    footer: {
      tagline:
        "Pipe manufacturing, construction, commissioning, and installation services for industrial and energy projects.",
      companyTitle: "Company",
      businessTitle: "Business",
      contactTitle: "Contact",
      rights: "All rights reserved.",
    },
    pages: {
      business: {
        seoTitle: "Business | Allpro EPC",
        seoDescription:
          "Explore Allpro EPC services: steel pipe & fittings manufacturing, oil & gas and electrical civil construction, QA/QC commissioning, and geothermal installation.",
        eyebrow: "What We Do",
        title: "Business",
        description:
          "Industrial manufacturing, construction, installation, and commissioning services.",
        viewAllServices: "View All Service Pages →",
        learnMore: "Learn More",
      },
      servicesIndex: {
        seoTitle: "Services | Allpro EPC",
        seoDescription:
          "Browse Allpro EPC industrial services: pipe & pipe fittings manufacturing, civil construction, commissioning QA/QC, and heating & geothermal installation.",
        eyebrow: "Service Directory",
        title: "Services",
        description:
          "Detailed engineering, manufacturing, construction, and commissioning capabilities.",
        learnMore: "Learn More",
      },
      serviceDetail: {
        eyebrow: "Service Scope",
        overview: "Overview",
        capabilities: "Key Capabilities",
        deliverables: "Deliverables",
        requestConsultation: "Request Consultation",
        backToBusiness: "Back to Business",
        otherServices: "Other Services",
        viewAllServices: "View All Services →",
        learnMore: "Learn More",
      },
      businessAreas: {
        seoTitle: "Business Areas | Allpro EPC",
        seoDescription:
          "Allpro EPC registered business areas in Indonesia: pipe manufacturing, oil & gas and electrical civil construction, QA/QC commissioning, and geothermal.",
        eyebrow: "Where We Work",
        title: "Business Areas",
        description: "The fields of work we are registered and ready to deliver in.",
        areas: [
          {
            title: "Pipe & Pipe Fittings Manufacturing",
            text: "Manufacturing of steel and iron pipes and pipe fittings, including seamless and welded pipe, casing, tubing, and line pipe.",
          },
          {
            title: "Oil & Gas Civil Construction",
            text: "Civil construction works for oil and gas facilities and related infrastructure.",
          },
          {
            title: "Process Commissioning, QA & QC",
            text: "Commissioning of industrial processes, together with quality assurance and quality control services.",
          },
          {
            title: "Heating & Geothermal Installation",
            text: "Installation of heating systems and geothermal facilities.",
          },
          {
            title: "Electrical Civil Construction",
            text: "Civil construction works for electrical facilities and infrastructure.",
          },
          {
            title: "Waste Treatment Infrastructure",
            text: "Construction of infrastructure and facilities for solid, liquid, and gas waste treatment systems.",
          },
          {
            title: "Telecommunication Civil Works",
            text: "Civil construction of telecommunication facilities for transportation infrastructure.",
          },
          {
            title: "Dredging",
            text: "Dredging works for waterways and related infrastructure.",
          },
        ],
      },
      about: {
        seoTitle: "About Us | Allpro EPC",
        seoDescription:
          "Learn about Allpro EPC: who we are, our vision and mission, and the values that guide our work.",
        eyebrow: "Company Profile",
        title: "About Us",
        description: "Get to know Allpro EPC and the values behind our work.",
        imageAlt: "Allpro EPC team",
        whoWeAre: "Who We Are",
        paragraphs: [
          "PT Allpro EPC Internasional is an Indonesian company headquartered in Cikupa, Tangerang, Banten. We provide civil construction, installation, and commissioning services for the energy and industrial sectors, covering oil and gas civil construction, geothermal and heating installations, electrical and telecommunication civil works, and waste treatment infrastructure. Alongside our construction work, we offer industrial process commissioning, quality assurance (QA) and quality control (QC) services, as well as dredging.",
          "Our scope also includes the manufacture of steel and iron pipes and pipe fittings. Guided by a commitment to safety, security, health, and environmental stewardship, we aim to deliver reliable, high-quality work for our partners and clients.",
        ],
        stats: [
          { value: "00+", label: "Years of Experience" },
          { value: "00+", label: "Projects Completed" },
          { value: "00+", label: "Clients" },
          { value: "00+", label: "Professionals" },
        ],
        visionTitle: "Vision",
        vision: "Vision statement. Write the company vision here.",
        missionTitle: "Mission",
        missions: ["Mission point 1", "Mission point 2", "Mission point 3"],
        valuesTitle: "Our Values",
        values: [
          { title: "Safety", text: "Short description of this value." },
          { title: "Quality", text: "Short description of this value." },
          { title: "Integrity", text: "Short description of this value." },
          { title: "Innovation", text: "Short description of this value." },
        ],
      },
      projects: {
        seoTitle: "Projects | Allpro EPC",
        seoDescription:
          "Selected projects delivered by Allpro EPC across oil & gas, power, and industrial sectors.",
        eyebrow: "Our Work",
        title: "Projects",
        description: "Selected projects we have delivered for our clients.",
        items: [
          {
            id: "oil-gas",
            title: "Project Name 1",
            category: "Oil & Gas",
            client: "Client name",
            location: "Location",
            year: "2026",
            summary: "Short description of the project and the work that was delivered.",
          },
          {
            id: "power",
            title: "Project Name 2",
            category: "Power",
            client: "Client name",
            location: "Location",
            year: "2026",
            summary: "Short description of the project and the work that was delivered.",
          },
          {
            id: "industries",
            title: "Project Name 3",
            category: "Industrial",
            client: "Client name",
            location: "Location",
            year: "2026",
            summary: "Short description of the project and the work that was delivered.",
          },
        ],
      },
      career: {
        seoTitle: "Career | Allpro EPC",
        seoDescription:
          "Join the Allpro EPC team. See our open positions and how to apply.",
        eyebrow: "Join Us",
        title: "Career",
        description: "Build your career with a team that delivers engineering solutions.",
        openPositions: "Open Positions",
        apply: "Apply",
        noOpenings:
          "There are no open positions right now. You are welcome to send your CV and we will keep it on file.",
        sendCvPrompt: "Do not see a role that fits? Send your CV to",
        vacancies: [
          {
            title: "Position Title 1",
            type: "Full-time",
            location: "Location",
            summary: "Short description of the role and the main requirements.",
          },
          {
            title: "Position Title 2",
            type: "Full-time",
            location: "Location",
            summary: "Short description of the role and the main requirements.",
          },
        ],
      },
      news: {
        seoTitle: "News | Allpro EPC",
        seoDescription: "Latest news and announcements from Allpro EPC.",
        eyebrow: "Latest Updates",
        title: "News",
        description: "News and announcements from Allpro EPC.",
        readMore: "Read More",
        empty: "No news yet. Please check back soon.",
        locale: "en-US",
        posts: [
          {
            title: "News Title 1",
            date: "2026-12-01",
            summary: "Short summary of the news or announcement.",
            href: "",
          },
          {
            title: "News Title 2",
            date: "2026-11-15",
            summary: "Short summary of the news or announcement.",
            href: "",
          },
          {
            title: "News Title 3",
            date: "2026-11-01",
            summary: "Short summary of the news or announcement.",
            href: "",
          },
        ],
      },
      contact: {
        seoTitle: "Contact | Allpro EPC",
        seoDescription:
          "Contact Allpro EPC in Cikupa, Tangerang, Indonesia. Request an engineering, pipe manufacturing, construction, or commissioning consultation.",
        eyebrow: "We Are Here to Help",
        title: "Contact",
        description: "Reach out to discuss your project or ask us a question.",
      },
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      business: "Bisnis",
      businessareas: "Bidang Usaha",
      projects: "Proyek",
      career: "Karier",
      news: "Berita",
      contact: "Kontak",
      openMenu: "Buka menu",
      switchLabel: "Ganti bahasa",
    },
    hero: {
      eyebrow: "Selamat Datang di Allpro EPC",
      title: "Solusi Rekayasa Inovatif",
      imageAlt: "Lokasi proyek rekayasa dan konstruksi industri Allpro EPC",
      ctaLabel: "Mulai Konsultasi",
    },
    profile: {
      srTitle: "Tentang Allpro EPC",
      imageAlt: "Tim teknik Allpro EPC di lapangan",
      lead: "Allpro EPC menghadirkan layanan manufaktur pipa, konstruksi sipil, commissioning, dan instalasi untuk proyek industri dan energi, dengan fokus pada keselamatan dan kualitas.",
      bodyStart: "Perusahaan kami berkomitmen menyediakan",
      highlight1: "layanan manufaktur pipa, konstruksi, commissioning, dan instalasi",
      bodyMid: " terbaik, termasuk dukungan QA/QC, bagi klien di sektor",
      highlight2: "minyak & gas, ketenagalistrikan, dan industri",
      bodyEnd: ".",
      ctaLabel: "Selengkapnya",
    },
    businessSection: {
      title: "Bisnis Kami",
      viewMoreCard: "selengkapnya →",
      viewMore: "Lihat Semua",
    },
    businessAreasSection: {
      title: "Bidang Usaha",
      viewMore: "Lihat Semua",
      sectors: [
        {
          title: "Minyak & Gas",
          description:
            "Konstruksi sipil untuk fasilitas minyak dan gas, didukung commissioning, QA/QC, serta manufaktur pipa dan sambungan pipa.",
          links: [
            { label: "Konstruksi sipil", href: "/projects#oil-gas" },
            { label: "Pipa & sambungan", href: "/projects#oil-gas" },
          ],
        },
        {
          title: "Kelistrikan",
          description:
            "Konstruksi sipil kelistrikan dan instalasi panas bumi untuk kebutuhan energi dan industri.",
          links: [
            { label: "Instalasi panas bumi", href: "/projects#power" },
            { label: "Sipil kelistrikan", href: "/projects#power" },
          ],
        },
        {
          title: "Industri",
          description:
            "Manufaktur pipa, commissioning dengan QA/QC, dan konstruksi sipil untuk pabrik dan kawasan industri.",
          links: [
            { label: "Pabrik & manufaktur", href: "/projects#industries" },
            { label: "Commissioning & QA/QC", href: "/projects#industries" },
          ],
        },
      ],
    },
    contactSection: {
      title: "Hubungi Kami",
      subtitle:
        "Memiliki rencana proyek atau pertanyaan? Kirimkan pesan dan tim kami akan segera menghubungi Anda.",
      addressLabel: "Alamat",
      phoneLabel: "Telepon",
      emailLabel: "Email",
      hoursLabel: "Jam Operasional",
      form: {
        name: "Nama Lengkap",
        namePlaceholder: "Nama Anda",
        email: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        phone: "Telepon",
        phonePlaceholder: "+62 ...",
        subject: "Subjek",
        subjectPlaceholder: "Ada yang bisa kami bantu?",
        message: "Pesan",
        messagePlaceholder: "Ceritakan kebutuhan proyek Anda",
        submit: "Kirim Pesan",
      },
    },
    clients: {
      title: "Klien Kami",
    },
    footer: {
      tagline:
        "Layanan manufaktur pipa, konstruksi, commissioning, dan instalasi untuk proyek industri dan energi.",
      companyTitle: "Perusahaan",
      businessTitle: "Bisnis",
      contactTitle: "Kontak",
      rights: "Hak cipta dilindungi.",
    },
    pages: {
      business: {
        seoTitle: "Bisnis & Layanan | Allpro EPC",
        seoDescription:
          "Jelajahi layanan Allpro EPC: manufaktur pipa baja & fitting, konstruksi sipil migas dan kelistrikan, commissioning QA/QC, serta instalasi panas bumi.",
        eyebrow: "Layanan Kami",
        title: "Bisnis",
        description:
          "Layanan manufaktur industri, konstruksi sipil, instalasi, dan commissioning.",
        viewAllServices: "Lihat Halaman Semua Layanan →",
        learnMore: "Selengkapnya",
      },
      servicesIndex: {
        seoTitle: "Layanan | Allpro EPC",
        seoDescription:
          "Daftar layanan industri Allpro EPC: manufaktur pipa & fitting, konstruksi sipil, commissioning QA/QC, serta instalasi pemanas & panas bumi.",
        eyebrow: "Direktori Layanan",
        title: "Layanan",
        description:
          "Kapabilitas lengkap di bidang rekayasa, manufaktur, konstruksi, dan commissioning.",
        learnMore: "Selengkapnya",
      },
      serviceDetail: {
        eyebrow: "Ruang Lingkup Layanan",
        overview: "Ringkasan",
        capabilities: "Kapabilitas Utama",
        deliverables: "Hasil Kerja",
        requestConsultation: "Ajukan Konsultasi",
        backToBusiness: "Kembali ke Bisnis",
        otherServices: "Layanan Lainnya",
        viewAllServices: "Lihat Semua Layanan →",
        learnMore: "Selengkapnya",
      },
      businessAreas: {
        seoTitle: "Bidang Usaha | Allpro EPC",
        seoDescription:
          "Bidang usaha terdaftar Allpro EPC di Indonesia: manufaktur pipa, konstruksi sipil migas dan kelistrikan, commissioning QA/QC, dan panas bumi.",
        eyebrow: "Area Layanan",
        title: "Bidang Usaha",
        description: "Bidang pekerjaan yang terdaftar dan siap kami kerjakan.",
        areas: [
          {
            title: "Industri Pipa & Sambungan Pipa",
            text: "Manufaktur pipa baja dan besi serta sambungan pipa, termasuk pipa seamless dan welded, casing, tubing, dan line pipe.",
          },
          {
            title: "Konstruksi Sipil Minyak & Gas",
            text: "Pekerjaan konstruksi sipil untuk fasilitas minyak dan gas beserta infrastruktur pendukungnya.",
          },
          {
            title: "Commissioning Proses, QA & QC",
            text: "Commissioning proses industri yang dilengkapi layanan penjaminan mutu (QA) dan pengendalian mutu (QC).",
          },
          {
            title: "Instalasi Pemanas & Panas Bumi",
            text: "Pemasangan sistem pemanas industri dan fasilitas pembangkit panas bumi (geothermal).",
          },
          {
            title: "Konstruksi Sipil Kelistrikan",
            text: "Pekerjaan konstruksi sipil untuk fasilitas dan infrastruktur ketenagalistrikan.",
          },
          {
            title: "Infrastruktur Pengolahan Limbah",
            text: "Pembangunan infrastruktur dan fasilitas sistem pengolahan limbah padat, cair, dan gas.",
          },
          {
            title: "Konstruksi Sipil Telekomunikasi",
            text: "Konstruksi sipil fasilitas telekomunikasi untuk prasarana transportasi.",
          },
          {
            title: "Pengerukan (Dredging)",
            text: "Pekerjaan pengerukan untuk alur pelayaran dan infrastruktur terkait.",
          },
        ],
      },
      about: {
        seoTitle: "Tentang Kami | Allpro EPC",
        seoDescription:
          "Kenali Allpro EPC: profil perusahaan, visi dan misi, serta nilai-nilai yang menjadi landasan kerja kami.",
        eyebrow: "Profil Perusahaan",
        title: "Tentang Kami",
        description: "Kenali Allpro EPC dan nilai-nilai di balik setiap pekerjaan kami.",
        imageAlt: "Tim Allpro EPC",
        whoWeAre: "Siapa Kami",
        paragraphs: [
          "PT Allpro EPC Internasional adalah perusahaan Indonesia yang berkantor pusat di Cikupa, Tangerang, Banten. Kami menyediakan layanan konstruksi sipil, instalasi, dan commissioning untuk sektor energi dan industri, mencakup konstruksi sipil minyak dan gas, instalasi panas bumi dan pemanas, pekerjaan sipil kelistrikan dan telekomunikasi, serta infrastruktur pengolahan limbah. Selain pekerjaan konstruksi, kami menawarkan commissioning proses industri, layanan penjaminan mutu (QA) dan pengendalian mutu (QC), serta pengerukan (dredging).",
          "Lingkup kami juga mencakup manufaktur pipa baja dan besi serta sambungan pipa. Dengan komitmen pada keselamatan, keamanan, kesehatan, dan kelestarian lingkungan, kami berupaya menghadirkan pekerjaan yang andal dan berkualitas tinggi bagi mitra dan klien kami.",
        ],
        stats: [
          { value: "00+", label: "Tahun Pengalaman" },
          { value: "00+", label: "Proyek Selesai" },
          { value: "00+", label: "Klien" },
          { value: "00+", label: "Tenaga Profesional" },
        ],
        visionTitle: "Visi",
        vision: "Pernyataan visi perusahaan. Tuliskan visi perusahaan di sini.",
        missionTitle: "Misi",
        missions: ["Poin misi 1", "Poin misi 2", "Poin misi 3"],
        valuesTitle: "Nilai-Nilai Kami",
        values: [
          { title: "Safety", text: "Deskripsi singkat nilai keselamatan kerja." },
          { title: "Quality", text: "Deskripsi singkat nilai kualitas." },
          { title: "Integrity", text: "Deskripsi singkat nilai integritas." },
          { title: "Innovation", text: "Deskripsi singkat nilai inovasi." },
        ],
      },
      projects: {
        seoTitle: "Proyek | Allpro EPC",
        seoDescription:
          "Daftar proyek pilihan yang dikerjakan oleh Allpro EPC di sektor migas, kelistrikan, dan industri.",
        eyebrow: "Portofolio",
        title: "Proyek",
        description: "Proyek pilihan yang telah kami selesaikan untuk klien kami.",
        items: [
          {
            id: "oil-gas",
            title: "Nama Proyek 1",
            category: "Minyak & Gas",
            client: "Nama klien",
            location: "Lokasi",
            year: "2026",
            summary: "Ringkasan singkat proyek dan pekerjaan yang telah diselesaikan.",
          },
          {
            id: "power",
            title: "Nama Proyek 2",
            category: "Kelistrikan",
            client: "Nama klien",
            location: "Lokasi",
            year: "2026",
            summary: "Ringkasan singkat proyek dan pekerjaan yang telah diselesaikan.",
          },
          {
            id: "industries",
            title: "Nama Proyek 3",
            category: "Industri",
            client: "Nama klien",
            location: "Lokasi",
            year: "2026",
            summary: "Ringkasan singkat proyek dan pekerjaan yang telah diselesaikan.",
          },
        ],
      },
      career: {
        seoTitle: "Karier | Allpro EPC",
        seoDescription:
          "Bergabung bersama tim Allpro EPC. Lihat posisi yang tersedia dan cara melamar.",
        eyebrow: "Bergabung",
        title: "Karier",
        description: "Bangun karier Anda bersama tim yang menghadirkan solusi rekayasa.",
        openPositions: "Posisi Terbuka",
        apply: "Lamar",
        noOpenings:
          "Saat ini belum ada lowongan terbuka. Anda tetap dapat mengirimkan CV untuk kami simpan sebagai arsip kandidat.",
        sendCvPrompt: "Belum menemukan posisi yang sesuai? Kirimkan CV Anda ke",
        vacancies: [
          {
            title: "Judul Posisi 1",
            type: "Full-time",
            location: "Lokasi",
            summary: "Deskripsi singkat peran dan kualifikasi utama.",
          },
          {
            title: "Judul Posisi 2",
            type: "Full-time",
            location: "Lokasi",
            summary: "Deskripsi singkat peran dan kualifikasi utama.",
          },
        ],
      },
      news: {
        seoTitle: "Berita | Allpro EPC",
        seoDescription: "Berita dan pengumuman terbaru dari Allpro EPC.",
        eyebrow: "Kabar Terbaru",
        title: "Berita",
        description: "Berita dan pengumuman resmi dari Allpro EPC.",
        readMore: "Baca Selengkapnya",
        empty: "Belum ada berita. Silakan periksa kembali nanti.",
        locale: "id-ID",
        posts: [
          {
            title: "Judul Berita 1",
            date: "2026-12-01",
            summary: "Ringkasan singkat berita atau pengumuman.",
            href: "",
          },
          {
            title: "Judul Berita 2",
            date: "2026-11-15",
            summary: "Ringkasan singkat berita atau pengumuman.",
            href: "",
          },
          {
            title: "Judul Berita 3",
            date: "2026-11-01",
            summary: "Ringkasan singkat berita atau pengumuman.",
            href: "",
          },
        ],
      },
      contact: {
        seoTitle: "Kontak | Allpro EPC",
        seoDescription:
          "Hubungi Allpro EPC di Cikupa, Tangerang, Indonesia. Ajukan konsultasi rekayasa, manufaktur pipa, konstruksi, atau commissioning.",
        eyebrow: "Kami Siap Membantu",
        title: "Kontak",
        description: "Hubungi kami untuk mendiskusikan proyek atau mengajukan pertanyaan.",
      },
    },
  },
} as const;