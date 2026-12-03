import type { ImageMetadata } from "astro";
import pipingImg from "../assets/pipeworks.jpg";
import constructionImg from "../assets/construction.jpg";
import commissioningImg from "../assets/commissioning.jpg";
import geothermalImg from "../assets/geothermal.jpg";

export type Lang = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  cardLinkLabel: LocalizedText;
  image: ImageMetadata;
  summary: LocalizedText;
  items: { en: string[]; id: string[] };
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  overview: LocalizedText;
  deliverables: { en: string[]; id: string[] };
}

export const SITE = {
  name: "Allpro EPC",
  url: "https://allproepc.com",
  defaultTitle: {
    en: "Allpro EPC | Pipe Manufacturing, Construction & Commissioning",
    id: "Allpro EPC | Manufaktur Pipa, Konstruksi & Commissioning Indonesia",
  },
  defaultDescription: {
    en: "Allpro EPC delivers pipe & fittings manufacturing, oil & gas and electrical civil construction, QA/QC commissioning, and geothermal installation in Indonesia.",
    id: "Allpro EPC menyediakan manufaktur pipa & fitting, konstruksi sipil migas dan kelistrikan, commissioning QA/QC, serta instalasi panas bumi di Indonesia.",
  },
  defaultOgImage: "/bg-hero.jpg",
  logo: "/AllProLogo.png",
  contact: {
    address:
      "Bizpoint Blok Istanbul Nomor 5, Desa/Kelurahan Sukamulya, Kec. Cikupa, Kab. Tangerang, Banten, Kode Pos 15710, Indonesia",
    streetAddress: "Bizpoint Blok Istanbul Nomor 5, Sukamulya, Cikupa",
    locality: "Kab. Tangerang",
    region: "Banten",
    postalCode: "15710",
    country: "ID",
    phone: "+62816849705",
    email: "info.allproepc@gmail.com",
    hours: {
      en: "Monday - Friday, 08:00 - 17:00",
      id: "Senin - Jumat, 08:00 - 17:00",
    },
    openingHoursSchema: "Mo-Fr 08:00-17:00",
  },
} as const;

// TODO: replace enginerImg with dedicated project photos for construction, commissioning, and installation.
export const SERVICES: ServiceItem[] = [
  {
    id: "pipe-manufacturing",
    title: {
      en: "Pipe & Pipe Fittings",
      id: "Pipa & Fitting Pipa",
    },
    shortTitle: {
      en: "Pipe & Fittings",
      id: "Pipa & Fitting",
    },
    cardLinkLabel: {
      en: "Pipe manufacturing",
      id: "Manufaktur pipa",
    },
    image: pipingImg,
    summary: {
      en: "Manufacturing of steel and iron pipes and pipe fittings for industrial use.",
      id: "Manufaktur pipa baja dan besi serta sambungan (fitting) pipa untuk kebutuhan industri.",
    },
    items: {
      en: [
        "Seamless and welded pipe",
        "Threaded seamless pipe, casing, and tubing",
        "Line pipe",
      ],
      id: [
        "Pipa seamless dan welded",
        "Pipa seamless berulir, casing, dan tubing",
        "Line pipe",
      ],
    },
    seoTitle: {
      en: "Pipe & Pipe Fittings Manufacturing | Allpro EPC",
      id: "Manufaktur Pipa & Fitting Pipa | Allpro EPC",
    },
    seoDescription: {
      en: "Industrial steel and iron pipe manufacturing by Allpro EPC: seamless & welded pipe, threaded casing and tubing, and line pipe solutions.",
      id: "Manufaktur pipa baja dan besi industri oleh Allpro EPC: pipa seamless & welded, casing dan tubing berulir, serta solusi line pipe.",
    },
    overview: {
      en: "Allpro EPC manufactures precision steel and iron pipes and fittings engineered for demanding oil, gas, power, and industrial applications.",
      id: "Allpro EPC memproduksi pipa baja, besi, dan sambungan pipa presisi yang dirancang untuk aplikasi sektor minyak, gas, ketenagalistrikan, dan industri.",
    },
    deliverables: {
      en: [
        "Dimensional and material compliance inspection",
        "Seamless, welded, casing, tubing, and line pipe supply",
        "Custom pipe fittings for industrial piping systems",
        "Full traceability and mill test documentation",
      ],
      id: [
        "Inspeksi kesesuaian dimensi dan spesifikasi material",
        "Pengadaan pipa seamless, welded, casing, tubing, dan line pipe",
        "Fitting pipa kustom untuk sistem perpipaan industri",
        "Ketertelusuran penuh dan dokumentasi mill test certificate",
      ],
    },
  },
  {
    id: "construction",
    title: {
      en: "Construction",
      id: "Konstruksi",
    },
    shortTitle: {
      en: "Construction",
      id: "Konstruksi",
    },
    cardLinkLabel: {
      en: "Civil construction",
      id: "Konstruksi sipil",
    },
    image: constructionImg,
    summary: {
      en: "Civil construction works for oil and gas, electrical, waste treatment, and telecommunication infrastructure.",
      id: "Pekerjaan konstruksi sipil untuk fasilitas minyak & gas, kelistrikan, pengolahan limbah, dan infrastruktur telekomunikasi.",
    },
    items: {
      en: [
        "Oil and gas civil construction",
        "Electrical civil construction",
        "Dredging",
      ],
      id: [
        "Konstruksi sipil minyak dan gas",
        "Konstruksi sipil kelistrikan",
        "Pengerukan (dredging)",
      ],
    },
    seoTitle: {
      en: "Industrial & Civil Construction | Allpro EPC",
      id: "Konstruksi Sipil & Industri | Allpro EPC",
    },
    seoDescription: {
      en: "Civil construction services for oil & gas facilities, electrical infrastructure, waste treatment, telecom works, and dredging by Allpro EPC.",
      id: "Layanan konstruksi sipil untuk fasilitas migas, infrastruktur kelistrikan, pengolahan limbah, telekomunikasi, dan pengerukan oleh Allpro EPC.",
    },
    overview: {
      en: "We execute civil construction works across energy, industrial, and public infrastructure sectors with strict HSE and schedule discipline.",
      id: "Kami melaksanakan pekerjaan konstruksi sipil di sektor energi, industri, dan infrastruktur publik dengan disiplin K3 (HSE) dan ketepatan jadwal.",
    },
    deliverables: {
      en: [
        "Site preparation, earthworks, and dredging",
        "Foundations and structural works for oil, gas, and power facilities",
        "Waste treatment and telecommunication civil infrastructure",
        "HSE supervision and progress reporting",
      ],
      id: [
        "Persiapan lahan, pekerjaan tanah, dan pengerukan",
        "Pondasi dan pekerjaan struktur untuk fasilitas migas dan pembangkit listrik",
        "Infrastruktur sipil pengolahan limbah dan telekomunikasi",
        "Pengawasan HSE dan pelaporan progres berkala",
      ],
    },
  },
  {
    id: "commissioning",
    title: {
      en: "Commissioning, QA & QC",
      id: "Commissioning, QA & QC",
    },
    shortTitle: {
      en: "Commissioning",
      id: "Commissioning",
    },
    cardLinkLabel: {
      en: "QA & QC",
      id: "QA & QC",
    },
    image: commissioningImg,
    summary: {
      en: "Commissioning of industrial processes, supported by quality assurance and quality control.",
      id: "Commissioning proses industri yang didukung oleh penjaminan mutu (QA) dan pengendalian mutu (QC).",
    },
    items: {
      en: [
        "Industrial process commissioning",
        "Quality assurance (QA)",
        "Quality control (QC)",
      ],
      id: [
        "Commissioning proses industri",
        "Penjaminan mutu (QA)",
        "Pengendalian mutu (QC)",
      ],
    },
    seoTitle: {
      en: "Process Commissioning, QA & QC Services | Allpro EPC",
      id: "Layanan Commissioning Proses, QA & QC | Allpro EPC",
    },
    seoDescription: {
      en: "Systematic industrial process commissioning, quality assurance (QA), and quality control (QC) services to verify safe plant start-up.",
      id: "Layanan commissioning proses industri, quality assurance (QA), dan quality control (QC) yang sistematis untuk memastikan start-up fasilitas aman.",
    },
    overview: {
      en: "Our commissioning and QA/QC teams verify that every mechanical, piping, and process system meets design and safety specifications before handover.",
      id: "Tim commissioning dan QA/QC kami memverifikasi bahwa setiap sistem mekanikal, perpipaan, dan proses memenuhi standar desain serta keselamatan sebelum serah terima.",
    },
    deliverables: {
      en: [
        "Pre-commissioning inspection and punch-list closeout",
        "Loop checks, pressure testing, and functional verification",
        "QA/QC documentation and inspection test plans (ITP)",
        "Operational readiness and system handover packages",
      ],
      id: [
        "Inspeksi pre-commissioning dan penyelesaian punch-list",
        "Loop check, uji tekanan (pressure test), dan verifikasi fungsi",
        "Dokumentasi QA/QC dan Inspection Test Plan (ITP)",
        "Kesiapan operasional dan paket dokumen serah terima sistem",
      ],
    },
  },
  {
    id: "installation",
    title: {
      en: "Heating & Geothermal Installation",
      id: "Instalasi Pemanas & Panas Bumi",
    },
    shortTitle: {
      en: "Installation",
      id: "Instalasi",
    },
    cardLinkLabel: {
      en: "Heating & geothermal",
      id: "Pemanas & panas bumi",
    },
    image: geothermalImg,
    summary: {
      en: "Installation of heating systems and geothermal facilities.",
      id: "Instalasi sistem pemanas industri dan fasilitas energi panas bumi (geothermal).",
    },
    items: {
      en: [
        "Heating system installation",
        "Geothermal facility installation",
      ],
      id: [
        "Instalasi sistem pemanas",
        "Instalasi fasilitas panas bumi (geothermal)",
      ],
    },
    seoTitle: {
      en: "Heating & Geothermal Facility Installation | Allpro EPC",
      id: "Instalasi Sistem Pemanas & Panas Bumi | Allpro EPC",
    },
    seoDescription: {
      en: "Specialized installation of industrial heating systems and geothermal facilities delivered safely and reliably by Allpro EPC.",
      id: "Instalasi khusus sistem pemanas industri dan fasilitas panas bumi yang aman serta andal oleh Allpro EPC.",
    },
    overview: {
      en: "Allpro EPC delivers specialized installation for industrial heating systems and geothermal energy facilities, from mechanical fit-up to operational testing.",
      id: "Allpro EPC menangani instalasi khusus sistem pemanas industri dan fasilitas energi panas bumi, mulai dari perakitan mekanikal hingga pengujian operasional.",
    },
    deliverables: {
      en: [
        "Industrial heating equipment and piping installation",
        "Geothermal surface facility mechanical installation",
        "Thermal insulation and pressure safety integration",
        "Site testing and start-up support",
      ],
      id: [
        "Instalasi peralatan pemanas industri dan sistem perpipaan",
        "Instalasi mekanikal fasilitas permukaan panas bumi",
        "Isolasi termal dan integrasi sistem keselamatan tekanan",
        "Pengujian lapangan dan dukungan start-up",
      ],
    },
  },
];
