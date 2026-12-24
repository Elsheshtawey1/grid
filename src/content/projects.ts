import type { Localized } from "./site";

export type Project = {
  id: string;
  /** Project name as published by the client / owner; kept in Latin in both languages. */
  name: string;
  location: Localized;
  type: Localized;
  scope: Localized;
  client: string;
  owner?: string;
  year: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: Localized;
};

export const projects: Project[] = [
  {
    id: "belle-vie",
    name: "BELLE VIE",
    location: { en: "New Zayed City", ar: "مدينة زايد الجديدة" },
    type: { en: "Villa finishing", ar: "تشطيبات فيلات" },
    scope: { en: "Supply", ar: "توريد" },
    client: "Redcon Construction",
    owner: "Emaar Misr",
    year: "2026",
    image: "/images/projects/belle-vie-1600.webp",
    imageWidth: 1600,
    imageHeight: 1200,
    alt: {
      en: "Landscaped villas at the Belle Vie development in New Zayed City, seen from the garden walkway",
      ar: "فيلات مشروع Belle Vie بمدينة زايد الجديدة مع الممرات والمساحات الخضراء",
    },
  },
  {
    id: "rowdat-el-sayeda-2",
    name: "ROWDAT EL SAYEDA 2",
    location: { en: "El Sayeda Zeinab", ar: "السيدة زينب" },
    type: { en: "Residential building", ar: "مبنى سكني" },
    scope: { en: "Supply", ar: "توريد" },
    client: "Elrwaa Construction",
    owner: "Greater Cairo Construction Authority",
    year: "2025",
    image: "/images/projects/rowdat-el-sayeda-1600.webp",
    imageWidth: 1600,
    imageHeight: 1200,
    alt: {
      en: "The residential building delivered at Rowdat El Sayeda 2 in El Sayeda Zeinab, with its stone facade and entrance plaza",
      ar: "المبنى السكني المنفَّذ في مشروع روضة السيدة 2 بالسيدة زينب، بواجهته الحجرية وساحته الأمامية",
    },
  },
  {
    id: "agricultural-services-complex",
    name: "AGRICULTURAL SERVICES COMPLEX",
    location: { en: "Asyut Governorate", ar: "محافظة أسيوط" },
    type: { en: "Agricultural services complex", ar: "مجمع خدمات زراعية" },
    scope: { en: "Supply", ar: "توريد" },
    client: "",
    year: "2025",
    image: "/images/projects/agricultural-complex-1600.webp",
    imageWidth: 1600,
    imageHeight: 990,
    alt: {
      en: "The Agricultural Services Complex in Asyut Governorate, a two-storey building beside the irrigation canal",
      ar: "مجمع الخدمات الزراعية بمحافظة أسيوط، مبنى من طابقين على جانب الترعة",
    },
  },
];
