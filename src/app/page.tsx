import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { DesignSystemSection } from "@/components/DesignSystemSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { portfolioItemListJsonLd, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={portfolioItemListJsonLd()} />
      <Header />
      <main className="min-w-0 overflow-x-clip">
        <Hero />
        <WorkSection />
        <DesignSystemSection />
        <SkillsSection />
        <AboutSection />
        <ContactFooter />
      </main>
    </>
  );
}
