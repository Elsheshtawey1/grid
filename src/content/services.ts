import type { Localized } from "./site";

export type Pillar = {
  id: string;
  index: string;
  title: Localized;
  description: Localized;
};

export type SupplyLine = {
  id: string;
  index: string;
  title: Localized;
  description: Localized;
  /** Brand category shown with this supply line. */
  categoryId: "cables-and-wires" | "electrical-conduits" | "wiring-devices" | "low-voltage-panels" | "plumbing-pipes";
};

/** The two services described in the company profile. */
export const pillars: Pillar[] = [
  {
    id: "general-contracting",
    index: "01",
    title: { en: "General Contracting", ar: "المقاولات العامة" },
    description: {
      en: "Electrical installation and finishing works, executed to the approved drawings.",
      ar: "أعمال التركيبات الكهربائية والتشطيبات، تُنفَّذ وفق المخططات المعتمدة.",
    },
  },
  {
    id: "pricing-and-quantity-takeoff",
    index: "02",
    title: { en: "Pricing & Quantity Takeoff", ar: "التسعير وحصر الكميات" },
    description: {
      en: "Bills of quantities and priced quotations prepared by an electrical pricing engineer.",
      ar: "جداول كميات وعروض أسعار مُسعَّرة، يُعِدّها مهندس تسعير كهربائي.",
    },
  },
];

/** The five supply lines described in the company profile. */
export const supplyLines: SupplyLine[] = [
  {
    id: "cables-and-wires",
    index: "01",
    title: { en: "Cables and Wires", ar: "الكابلات والأسلاك" },
    description: {
      en: "Power, control and low-voltage cables and wires.",
      ar: "كابلات وأسلاك القدرة والتحكم والجهد المنخفض.",
    },
    categoryId: "cables-and-wires",
  },
  {
    id: "electrical-conduits",
    index: "02",
    title: { en: "Electrical Conduits", ar: "المواسير الكهربائية" },
    description: {
      en: "PVC conduits, flexible hoses and fittings for electrical installations.",
      ar: "مواسير PVC وخراطيم مرنة ووصلات للتركيبات الكهربائية.",
    },
    categoryId: "electrical-conduits",
  },
  {
    id: "wiring-devices",
    index: "03",
    title: { en: "Wiring Devices", ar: "أدوات التوصيل" },
    description: {
      en: "Switches, sockets and accessories from leading approved brands.",
      ar: "مفاتيح ومقابس وملحقات من علامات تجارية معتمدة ورائدة.",
    },
    categoryId: "wiring-devices",
  },
  {
    id: "low-voltage-panels",
    index: "04",
    title: { en: "Low Voltage Panels", ar: "لوحات الجهد المنخفض" },
    description: {
      en: "Low voltage panels, distribution boards, empty enclosures and electrical accessories.",
      ar: "لوحات جهد منخفض ولوحات توزيع وحاويات فارغة وملحقات كهربائية.",
    },
    categoryId: "low-voltage-panels",
  },
  {
    id: "plumbing-pipes",
    index: "05",
    title: { en: "Plumbing Pipes", ar: "مواسير السباكة" },
    description: {
      en: "Plumbing pipes and fittings.",
      ar: "مواسير ووصلات السباكة.",
    },
    categoryId: "plumbing-pipes",
  },
];

/** The full service list used in navigation lists: 2 services followed by 5 supply lines. */
export const allServiceLinks = [
  ...pillars.map((pillar) => ({
    id: pillar.id,
    index: pillar.index,
    title: pillar.title,
    description: pillar.description,
    href: `/services#${pillar.id}`,
  })),
  ...supplyLines.map((line) => ({
    id: line.id,
    index: line.index,
    title: line.title,
    description: line.description,
    href: `/services#${line.id}`,
  })),
];
