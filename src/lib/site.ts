export const siteConfig = {
  name: "ADMARA STUDIO",
  description:
    "Where desire becomes art. ADMARA STUDIO connects elite photographers with creative visionaries to produce glamour, editorial, and artistic content—amplified by AI post-production.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://admara-studio.vercel.app",
  ogImage: "/images/og.svg",
  tagline: "Art. Desire. Image.",
  taglineSecondary: "Where desire becomes art.",
  location: "Bangkok, Thailand",
  operatingScope: "Operating worldwide",
  email: "studio@admara.studio",
  lookbookUrl: "https://canva.link/wv74j9k54g8s9xi",
  links: {
    github: "https://github.com/yourusername/admara-studio",
  },
  social: {
    instagram: "https://instagram.com",
  },
};

export type SiteConfig = typeof siteConfig;
