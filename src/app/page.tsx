import SiteUIProvider from "@/components/site/ui-context";
import Header from "@/components/site/Header";
import WhatsAppPill from "@/components/site/WhatsAppPill";
import Hero from "@/components/home/Hero";
import ProgramsSection from "@/components/home/ProgramsSection";
import FactsSection from "@/components/home/FactsSection";
import CurriculumSection from "@/components/home/CurriculumSection";
import PillarsSection from "@/components/home/PillarsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsSection from "@/components/home/NewsSection";
import FaqSection from "@/components/home/FaqSection";
import Footer from "@/components/home/Footer";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Home() {
  // Cached at build; Next.js re-validates it via Cache Components.
  const year = await getCopyrightYear();

  return (
    <SiteUIProvider>
      <Header />
      <main>
        <Hero />
        <ProgramsSection />
        <FactsSection />
        <CurriculumSection />
        <PillarsSection />
        <TestimonialsSection />
        <NewsSection />
        <FaqSection />
      </main>
      <Footer year={year} />
      <WhatsAppPill />
    </SiteUIProvider>
  );
}
