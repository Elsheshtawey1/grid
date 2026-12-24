import type { Localized } from "./site";

export type ProcessStep = {
  index: string;
  title: Localized;
  description: Localized;
};

export type Commitment = {
  id: string;
  title: Localized;
  description: Localized;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: { en: "Enquiry", ar: "الاستفسار" },
    description: {
      en: "We receive the drawings, specification or material list.",
      ar: "نستلم المخططات أو المواصفات أو قائمة المواد.",
    },
  },
  {
    index: "02",
    title: { en: "Takeoff", ar: "حصر الكميات" },
    description: {
      en: "Quantities are calculated in detail from the drawings.",
      ar: "تُحسب الكميات بالتفصيل من المخططات.",
    },
  },
  {
    index: "03",
    title: { en: "Quotation", ar: "عرض السعر" },
    description: {
      en: "An itemised quotation with unit prices and VAT shown separately.",
      ar: "عرض سعر مفصّل ببنود، بأسعار وحدة وضريبة قيمة مضافة معروضة بشكل منفصل.",
    },
  },
  {
    index: "04",
    title: { en: "Supply and Execution", ar: "التوريد والتنفيذ" },
    description: {
      en: "Materials are delivered, or works executed, to the approved specification.",
      ar: "تُسلَّم المواد أو تُنفَّذ الأعمال وفق المواصفات المعتمدة.",
    },
  },
  {
    index: "05",
    title: { en: "Handover", ar: "التسليم" },
    description: {
      en: "Final delivery with documents and support after handover.",
      ar: "تسليم نهائي مع المستندات والدعم بعد التسليم.",
    },
  },
];

export const commitments: Commitment[] = [
  {
    id: "quality",
    title: { en: "Quality", ar: "الجودة" },
    description: {
      en: "Materials that match the specification, from reliable manufacturers.",
      ar: "مواد مطابقة للمواصفات، من مصنّعين موثوقين.",
    },
  },
  {
    id: "accuracy",
    title: { en: "Accuracy", ar: "الدقة" },
    description: {
      en: "Quantities and prices checked before every quotation.",
      ar: "مراجعة الكميات والأسعار قبل كل عرض سعر.",
    },
  },
  {
    id: "schedule",
    title: { en: "Schedule", ar: "الجدول الزمني" },
    description: {
      en: "Delivery and execution planned around the project programme.",
      ar: "توريد وتنفيذ مخطَّطان وفق برنامج المشروع.",
    },
  },
  {
    id: "safety",
    title: { en: "Safety", ar: "السلامة" },
    description: {
      en: "Works carried out to Egyptian electrical codes and site safety rules.",
      ar: "تنفيذ الأعمال وفق الأكواد الكهربائية المصرية وقواعد السلامة في الموقع.",
    },
  },
];
