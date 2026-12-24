import type { Localized } from "./site";

export type Brand = {
  name: string;
  logo: string;
};

export type BrandCategory = {
  id: "cables-and-wires" | "electrical-conduits" | "wiring-devices" | "low-voltage-panels" | "plumbing-pipes";
  index: string;
  title: Localized;
  brands: Brand[];
};

/**
 * Brands exactly as listed in the company profile, in their original categories.
 * Logos are the manufacturer marks taken from the profile; nothing is redrawn.
 */
export const brandCategories: BrandCategory[] = [
  {
    id: "cables-and-wires",
    index: "01",
    title: { en: "Cables and Wires", ar: "الكابلات والأسلاك" },
    brands: [
      { name: "Elsewedy Electric", logo: "/brand/elsewedy-electric.webp" },
      { name: "Egypt Cable (ECM)", logo: "/brand/egypt-cable-ecm.webp" },
      { name: "Giza Cable Industries (GC3)", logo: "/brand/giza-cable-industries.webp" },
      { name: "Energya Cables", logo: "/brand/energya-cables.webp" },
      { name: "Egypt Electric Cables", logo: "/brand/egypt-electric-cables.webp" },
      { name: "Electro Cable Egypt", logo: "/brand/electro-cable-egypt.webp" },
      { name: "BICC Cables", logo: "/brand/bicc-cables.webp" },
      { name: "El Doctor for Cables", logo: "/brand/el-doctor-cables.webp" },
      { name: "TAQA SWEDEX", logo: "/brand/taqa-swdex.webp" },
    ],
  },
  {
    id: "electrical-conduits",
    index: "02",
    title: { en: "Electrical Conduits", ar: "المواسير الكهربائية" },
    brands: [
      { name: "Beit El Handasa", logo: "/brand/beit-el-handasa.webp" },
      { name: "New EGA", logo: "/brand/new-ega.webp" },
      { name: "Marshall-Tufflex", logo: "/brand/marshall-tufflex.webp" },
      { name: "Mostafa Mahmoud", logo: "/brand/mostafa-mahmoud.webp" },
      { name: "El Rehab", logo: "/brand/el-rehab.webp" },
      { name: "Decoduct", logo: "/brand/decoduct.webp" },
    ],
  },
  {
    id: "wiring-devices",
    index: "03",
    title: { en: "Wiring Devices", ar: "أدوات التوصيل" },
    brands: [
      { name: "Schneider Electric", logo: "/brand/schneider-electric.webp" },
      { name: "Bticino", logo: "/brand/bticino.webp" },
      { name: "Legrand", logo: "/brand/legrand.webp" },
      { name: "SAS Electric", logo: "/brand/sas-electric.webp" },
      { name: "Gewiss", logo: "/brand/gewiss.webp" },
      { name: "Venus", logo: "/brand/venus.webp" },
      { name: "Fora", logo: "/brand/fora.webp" },
      { name: "Sanhe Sharm", logo: "/brand/sanhe-sharm.webp" },
      { name: "Mora", logo: "/brand/mora.webp" },
      { name: "Konnice Electric", logo: "/brand/knonice-electric.webp" },
    ],
  },
  {
    id: "low-voltage-panels",
    index: "04",
    title: { en: "Low Voltage Panels", ar: "لوحات الجهد المنخفض" },
    brands: [
      { name: "Schneider Electric", logo: "/brand/schneider-electric.webp" },
      { name: "ABB", logo: "/brand/abb.webp" },
      { name: "Venus", logo: "/brand/venus.webp" },
      { name: "Sega.M", logo: "/brand/sega-m.webp" },
    ],
  },
  {
    id: "plumbing-pipes",
    index: "05",
    title: { en: "Plumbing Pipes", ar: "مواسير السباكة" },
    brands: [
      { name: "BR (Bänninger)", logo: "/brand/br-banninger.webp" },
      { name: "Techno One", logo: "/brand/techno-one.webp" },
    ],
  },
];

/** Flat, de-duplicated list used for the home page brand strip. */
export const allBrands: Brand[] = Array.from(
  new Map(brandCategories.flatMap((category) => category.brands).map((brand) => [brand.logo, brand])).values(),
);

export const brandCount = allBrands.length;
