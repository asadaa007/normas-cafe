export const siteConfig = {
  name: "Norma's Cafe",
  tagline: "Life is short... eat dessert first!",
  subtagline: "Serving Texas Comfort Food and Southern Hospitality Since 1956",
  description:
    "Since 1956, Norma's Cafe has been a Dallas institution for Texas home cooking. From eNORMAus Breakfasts to our Blue Plate Specials and famous Mile-High Pies™, every Texas-size dish is made with the highest quality ingredients.",
  phone: "(972) 820-5871",
  cateringPhone: "(972) 820-5871",
  cateringEmail: "catering@normascafe.com",
  founded: 1956,
  orderUrl: "https://order.online/business/normas-cafe-971855",
  cateringOrderUrl: "https://normascafe.gethoneycart.com/brand",
  merchUrl: "https://www.moq1.com/doglegsolutions/normas-cafe",
  reviewsUrl: "https://reviews.spillover.com/r/normascafe",
  appStoreUrl: "https://apps.apple.com/us/app/normas-cafe/id6447996703",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.spoton.olo.normascafe",
  appStoreBadge: "https://www.normascafe.com/images/design/applebadge.webp",
  playStoreBadge: "https://www.normascafe.com/images/design/googlebadge.webp",
  imageBase: "https://normascafe.com",
  logoUrl: "/logo.webp",
  logoRemoteUrl: "https://www.normascafe.com/images/design/logo.webp",
  social: {
    facebook: "https://www.facebook.com/NormasCafe/",
    instagram: "https://www.instagram.com/normascafe/",
    twitter: "https://x.com/NormasCafe",
    youtube: "https://www.youtube.com/user/NormasCafe1",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

/** Core header links — keep the bar readable */
export const primaryNavLinks: NavLink[] = [
  { label: "Menus", href: "/menu" },
  { label: "Locations", href: "/locations" },
  { label: "Catering", href: "/catering" },
  { label: "About", href: "/about" },
];

/** Secondary links — gift cards, gallery, VIP, merch, contact */
export const moreNavLinks: NavLink[] = [
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Shop", href: "/shop" },
  { label: "Gallery", href: "/gallery" },
  { label: "VIP Club", href: "/mailing-list" },
  { label: "Contact", href: "/contact" },
];

/** Full list for mobile menu & backwards compatibility */
export const navLinks: NavLink[] = [...primaryNavLinks, ...moreNavLinks];

/** Footer aligned with live site (Contact & Careers as pages, not extra IA) */
export const footerLinks = {
  explore: [
    { label: "Menus", href: "/menu" },
    { label: "Order Online", href: siteConfig.orderUrl, external: true },
    { label: "Catering", href: "/catering" },
    { label: "Locations", href: "/locations" },
    { label: "Gift Cards", href: "/gift-cards" },
    { label: "Shop", href: "/shop" },
  ],
  about: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "VIP Club", href: "/mailing-list" },
  ],
  connect: [
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
    { label: "Leave a Review", href: siteConfig.reviewsUrl, external: true },
  ],
};

export const homeGalleryImages = [
  "/spillover/proto/normascafe/images/gallery/home/home-gallery1.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery2.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery3.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery4.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery5.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery6.webp",
  "/spillover/proto/normascafe/images/gallery/home/home-gallery7.webp",
].map((p) => `${siteConfig.imageBase}${p}`);

export function assetUrl(path: string) {
  return path.startsWith("http") ? path : `${siteConfig.imageBase}${path}`;
}
