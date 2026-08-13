import type { Metadata } from "next";
import type { CaseStudy } from "@/data/caseStudies";
import { CASE_STUDIES } from "@/data/caseStudies";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vienvu-portfolio.vercel.app";

export const siteConfig = {
  name: "Vu Dinh Vien",
  fullName: "Vũ Đình Viễn",
  title: "UI/UX Engineer | App Design & Development",
  description:
    "UI/UX Engineer specializing in app design, design systems, and design-to-code implementation. Building responsive interfaces, component states, and production-ready React & Next.js experiences.",
  email: "vien03.work@gmail.com",
  phone: "+84965209565",
  locale: "en_US",
  keywords: [
    "UI/UX Engineer",
    "UI/UX design",
    "app design",
    "web app development",
    "design system",
    "design tokens",
    "design to code",
    "Figma",
    "React",
    "Next.js",
    "TypeScript",
    "mobile app UI",
    "product design",
    "frontend development",
    "Vũ Đình Viễn",
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/vudinhvien03/",
    github: "https://github.com/8vien8",
  },
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.fullName, url: `mailto:${siteConfig.email}` }],
  creator: siteConfig.fullName,
  formatDetection: { email: true, telephone: true, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: SITE_URL,
    siteName: `${siteConfig.name} — UI/UX Portfolio`,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export function caseStudyMetadata(study: CaseStudy): Metadata {
  const url = `${SITE_URL}/work/${study.slug}`;

  return {
    title: `${study.title} — UI/UX Case Study`,
    description: study.tagline,
    keywords: [
      study.title,
      "UI/UX case study",
      "app design",
      "design system",
      "design-to-code",
      ...study.techStack,
    ],
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      url,
      title: `${study.title} — UI/UX Case Study`,
      description: study.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — UI/UX Case Study`,
      description: study.tagline,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    jobTitle: "UI/UX Engineer",
    url: SITE_URL,
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
    knowsAbout: [
      "UI/UX Design",
      "App Design",
      "Design Systems",
      "React",
      "Next.js",
      "TypeScript",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.title,
    url: SITE_URL,
    description: siteConfig.description,
    inLanguage: "en",
    author: { "@type": "Person", name: siteConfig.fullName },
  };
}

export function caseStudyJsonLd(study: CaseStudy, index: number) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/work/${study.slug}`,
    url: `${SITE_URL}/work/${study.slug}`,
    name: study.title,
    headline: study.tagline,
    description: study.context,
    keywords: [
      "UI/UX",
      "app design",
      "design system",
      study.title,
      ...study.techStack,
    ].join(", "),
    author: {
      "@type": "Person",
      name: siteConfig.fullName,
      jobTitle: "UI/UX Engineer",
    },
    position: index + 1,
  };
}

export function portfolioItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "UI/UX Case Studies",
    itemListElement: CASE_STUDIES.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/work/${study.slug}`,
      name: study.title,
    })),
  };
}
