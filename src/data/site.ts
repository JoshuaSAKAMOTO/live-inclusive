import { SiteConfig, NavItem } from "@/types";

export const siteConfig: SiteConfig = {
  name: "逗子ライブインクルーシブ",
  description:
    "障がい者アーティストとトップアーティストが共演するインクルーシブなコンサート",
  statement: "音楽は、最初からずっと、インクルーシブだ",
  heroImage: "/images/hero.jpg",
  // 2027公演のクラウドファンディング（For Good）。設定するとトップに支援ボタンが表示される
  crowdfundingUrl: "https://for-good.net/project/1004477",
  contactPhone: "050-3578-2929",
  contactEmail: "support@zushiliveinclusive.com",
  socialLinks: [
    { type: "instagram", url: "https://www.instagram.com/live_inclusive/" },
    { type: "facebook", url: "https://www.facebook.com/zushiliveinclusive/" },
    { type: "x", url: "https://x.com/zushilive" },
  ],
};

export const navItems: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "NEWS", href: "/news" },
  { label: "PERFORMERS", href: "/performers" },
  { label: "TICKETS", href: "/tickets" },
  { label: "LOCATION", href: "/venue" },
  { label: "ARCHIVE", href: "/archive" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];
