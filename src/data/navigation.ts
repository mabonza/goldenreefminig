export interface NavItem {
  label: string;
  path: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Who We Are", path: "/who-we-are/" },
  { label: "Operations", path: "/operations/" },
  { label: "ESG", path: "/sustainability/" },
  { label: "Investors", path: "/investors/" },
  { label: "Careers", path: "/careers/" },
];

export const MORE_NAV_ITEMS: NavItem[] = [
  { label: "Community", path: "/community/" },
  { label: "Suppliers", path: "/suppliers/" },
  { label: "Media & Insights", path: "/media/" },
  { label: "Zimbabwe", path: "/zimbabwe/" },
];

export const ALL_NAV_ITEMS: NavItem[] = [...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS];
