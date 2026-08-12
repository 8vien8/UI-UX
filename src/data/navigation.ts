export const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "system", label: "System" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]["id"];

export const SECTION_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id);
