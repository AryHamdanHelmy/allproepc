import type { ImageMetadata } from "astro";
import pipingImg from "../assets/piping.jpeg";
import enginerImg from "../assets/enginer.jpg";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  cardLinkLabel: string;
  image: ImageMetadata;
  summary: string;
  items: string[];
  seoTitle: string;
  seoDescription: string;
  overview: string;
  deliverables: string[];
}

export const SITE = {
  name: "Allpro EPC",
  url: "https://allproepc.com",
  defaultTitle: "Allpro EPC | Pipe Manufacturing, Construction & Commissioning",
  defaultDescription:
    "Allpro EPC delivers pipe & fittings manufacturing, oil & gas and electrical civil construction, QA/QC commissioning, and geothermal installation in Indonesia.",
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
    hours: "Monday - Friday, 08:00 - 17:00",
    openingHoursSchema: "Mo-Fr 08:00-17:00",
  },
} as const;

// TODO: replace enginerImg with dedicated project photos for construction, commissioning, and installation.
export const SERVICES: ServiceItem[] = [
  {
    id: "pipe-manufacturing",
    title: "Pipe & Pipe Fittings",
    shortTitle: "Pipe & Fittings",
    cardLinkLabel: "Pipe manufacturing",
    image: pipingImg,
    summary:
      "Manufacturing of steel and iron pipes and pipe fittings for industrial use.",
    items: [
      "Seamless and welded pipe",
      "Threaded seamless pipe, casing, and tubing",
      "Line pipe",
    ],
    seoTitle: "Pipe & Pipe Fittings Manufacturing | Allpro EPC",
    seoDescription:
      "Industrial steel and iron pipe manufacturing by Allpro EPC: seamless & welded pipe, threaded casing and tubing, and line pipe solutions.",
    overview:
      "Allpro EPC manufactures precision steel and iron pipes and fittings engineered for demanding oil, gas, power, and industrial applications.",
    deliverables: [
      "Dimensional and material compliance inspection",
      "Seamless, welded, casing, tubing, and line pipe supply",
      "Custom pipe fittings for industrial piping systems",
      "Full traceability and mill test documentation",
    ],
  },
  {
    id: "construction",
    title: "Construction",
    shortTitle: "Construction",
    cardLinkLabel: "Civil construction",
    image: enginerImg,
    summary:
      "Civil construction works for oil and gas, electrical, waste treatment, and telecommunication infrastructure.",
    items: [
      "Oil and gas civil construction",
      "Electrical civil construction",
      "Dredging",
    ],
    seoTitle: "Industrial & Civil Construction | Allpro EPC",
    seoDescription:
      "Civil construction services for oil & gas facilities, electrical infrastructure, waste treatment, telecom works, and dredging by Allpro EPC.",
    overview:
      "We execute civil construction works across energy, industrial, and public infrastructure sectors with strict HSE and schedule discipline.",
    deliverables: [
      "Site preparation, earthworks, and dredging",
      "Foundations and structural works for oil, gas, and power facilities",
      "Waste treatment and telecommunication civil infrastructure",
      "HSE supervision and progress reporting",
    ],
  },
  {
    id: "commissioning",
    title: "Commissioning, QA & QC",
    shortTitle: "Commissioning",
    cardLinkLabel: "QA & QC",
    image: enginerImg,
    summary:
      "Commissioning of industrial processes, supported by quality assurance and quality control.",
    items: [
      "Industrial process commissioning",
      "Quality assurance (QA)",
      "Quality control (QC)",
    ],
    seoTitle: "Process Commissioning, QA & QC Services | Allpro EPC",
    seoDescription:
      "Systematic industrial process commissioning, quality assurance (QA), and quality control (QC) services to verify safe plant start-up.",
    overview:
      "Our commissioning and QA/QC teams verify that every mechanical, piping, and process system meets design and safety specifications before handover.",
    deliverables: [
      "Pre-commissioning inspection and punch-list closeout",
      "Loop checks, pressure testing, and functional verification",
      "QA/QC documentation and inspection test plans (ITP)",
      "Operational readiness and system handover packages",
    ],
  },
  {
    id: "installation",
    title: "Heating & Geothermal Installation",
    shortTitle: "Installation",
    cardLinkLabel: "Heating & geothermal",
    image: enginerImg,
    summary: "Installation of heating systems and geothermal facilities.",
    items: [
      "Heating system installation",
      "Geothermal facility installation",
    ],
    seoTitle: "Heating & Geothermal Facility Installation | Allpro EPC",
    seoDescription:
      "Specialized installation of industrial heating systems and geothermal facilities delivered safely and reliably by Allpro EPC.",
    overview:
      "Allpro EPC delivers specialized installation for industrial heating systems and geothermal energy facilities, from mechanical fit-up to operational testing.",
    deliverables: [
      "Industrial heating equipment and piping installation",
      "Geothermal surface facility mechanical installation",
      "Thermal insulation and pressure safety integration",
      "Site testing and start-up support",
    ],
  },
];
