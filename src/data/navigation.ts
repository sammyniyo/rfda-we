export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "About FDA", href: "#about" },
  {
    label: "Medicine",
    children: [
      { label: "Registration", href: "https://rwandafda.gov.rw/regulated-registered-products/" },
      { label: "Inspection", href: "https://rwandafda.gov.rw/inspection-medicine-form/" },
      { label: "Import and Export", href: "https://www.mis.rwandafda.gov.rw/login.iface" },
      { label: "Post market Surveillance", href: "https://pvims.rwandafda.gov.rw/security/landing" },
      { label: "Promotion and advertisement control for medical products", href: "https://rwandafda.gov.rw" },
    ],
  },
  { label: "Food", href: "https://rwandafda.gov.rw" },
  { label: "Medicated Cosmetics & Households Chemicals", href: "https://rwandafda.gov.rw" },
  { label: "Medical Devices", href: "https://rwandafda.gov.rw" },
  {
    label: "Clinical Trials and Vigilance",
    children: [
      { label: "Clinical Trial", href: "https://rwandafda.gov.rw/wp-content/uploads/2022/11/Guidelines_on_Clinical_Trial_Applications_in_Rwanda.pdf" },
      { label: "Vigilance", href: "https://pvims.rwandafda.gov.rw/security/landing" },
    ],
  },
  { label: "Tobacco", href: "https://rwandafda.gov.rw" },
  { label: "Contact", href: "https://rwandafda.gov.rw/contact/" },
  { label: "Latest News", href: "https://rwandafda.gov.rw/news/" },
];

export function isDropdown(item: NavItem): item is { label: string; children: NavLink[] } {
  return "children" in item && Array.isArray(item.children);
}
