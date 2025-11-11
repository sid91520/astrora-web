import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ZodiacGrid } from "@/components/ZodiacGrid";
//home

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a1128] text-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ZodiacGrid />
        {/*
        <HoroscopeSection />
        <ServicesSection />
        <AstrologerProfile />
        <BookingSection />
        <TestimonialsSection />
        <BlogSection />
        <FAQSection />
        <ContactSection /> */}
      </main>
      <Footer />
    </div>
  );
}
