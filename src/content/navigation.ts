import type { Dictionary } from "@/dictionaries";
import type { RoutePath } from "@/lib/i18n";

export type NavItem = {
  key: keyof Dictionary["nav"];
  path: RoutePath;
};

export const navItems: NavItem[] = [
  { key: "home", path: "" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "projects", path: "/projects" },
  { key: "brands", path: "/brands" },
  { key: "process", path: "/how-we-work" },
  { key: "contact", path: "/contact" },
];
