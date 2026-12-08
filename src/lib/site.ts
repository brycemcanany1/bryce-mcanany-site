// Central place for everything Bryce will want to edit later:
// links, IDs, and which photos exist yet.

export const site = {
  name: "Bryce McAnany",
  title: "Bryce McAnany | Digital Marketing & Analytics",
  description:
    "Bryce McAnany is a senior Marketing student at James Madison University focused on digital marketing and analytics, with internship experience running GA4 and reporting for a multi-brand franchise company.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the final domain is chosen.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bryce-mcanany-site.vercel.app",
  keywords: [
    "Bryce McAnany",
    "digital marketing",
    "marketing analytics",
    "Google Analytics 4",
    "James Madison University",
    "JMU marketing",
    "digital marketing associate",
  ],
  // Google Analytics 4 Measurement ID (personal property, "Vercel site" web stream).
  gaId: process.env.NEXT_PUBLIC_GA_ID || "G-7H96V7DDGJ",
  linkedin: "https://www.linkedin.com/in/bryce-mcanany-5869bb298/",
  // Paste the Formspree form ID here (or set NEXT_PUBLIC_FORMSPREE_ID in Vercel).
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "xbgoenjv",
  // Paste the YouTube video ID (the part after v=) once the video is uploaded.
  youtubeId: process.env.NEXT_PUBLIC_YOUTUBE_ID || "1XNcmtOIrwA",
  resumePath: "/resume.pdf",
};

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/portfolio",
    label: "Portfolio",
    children: [
      { href: "/portfolio/class-projects", label: "Class Projects" },
      { href: "/portfolio/internship", label: "PSB Internship" },
    ],
  },
  {
    href: "/study-abroad",
    label: "Study Abroad",
    children: [
      { href: "/study-abroad/greek-islands", label: "Greek Islands" },
      { href: "/study-abroad/bodrum", label: "Bodrum, Turkey" },
    ],
  },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

// Photos. When a value is null, a labeled placeholder shows instead,
// so the site still builds before every photo is added.
export const photos = {
  headshot: "/images/headshot.jpg" as string | null,
  contact: "/images/headshot.jpg" as string | null,
  presenting: "/images/presenting.jpg" as string | null,
  lacrosse: "/images/lacrosse.jpg" as string | null,
  thetaChi: "/images/theta-chi-derby.jpg" as string | null,
  // Official JMU Athletics mark, used unaltered with credit.
  jmu: "/images/jmu-duke-dog.png" as string | null,
  youthSports: "/images/lacrosse-region-champion.jpg" as string | null,
  kilic: "/images/kilic-fish-farm.jpg" as string | null,
  globalDukes: "/images/global-dukes-bodrum.jpg" as string | null,
  symiSunset: "/images/symi-harbor-sunset.jpg",
  symiNight: "/images/symi-harbor-night.jpg",
  symiFlags: "/images/symi-gialos-flags.jpg",
  patmos: "/images/patmos-skala-harbor.jpg",
};

import type { Metadata } from "next";

/** Link preview image for LinkedIn, Facebook, etc. (1200 x 630). */
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Bryce McAnany, Digital Marketing and Analytics, JMU Marketing class of 2027",
};

/** Per-page SEO: title, meta description, canonical URL, and share preview. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Bryce McAnany",
      title: `${title} | Bryce McAnany`,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: `${title} | Bryce McAnany`, description, images: [ogImage.url] },
  };
}
