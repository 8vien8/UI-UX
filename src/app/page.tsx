import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { DesignSystemSection } from "@/components/DesignSystemSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <>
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
