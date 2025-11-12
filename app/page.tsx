import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AboutSection } from "@/components/homePage/AboutSection";
import { AstrologerProfile } from "@/components/homePage/AstrologerProfile";
import { BlogSection } from "@/components/homePage/BlogSection";
import { BookingSection } from "@/components/homePage/BookingSection";
import { ContactSection } from "@/components/homePage/ContactSection";
import { FAQSection } from "@/components/homePage/FAQSection";
import { HeroSection } from "@/components/homePage/HeroSection";
import { HoroscopeSection } from "@/components/homePage/HoroscopeSection";
import { ServicesSection } from "@/components/homePage/ServicesSection";
import { TestimonialsSection } from "@/components/homePage/TestimonialsSection";
import { ZodiacGrid } from "@/components/homePage/ZodiacGrid";
//home

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a1128] text-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ZodiacGrid />
        <HoroscopeSection />
        <ServicesSection />
        <AstrologerProfile />
        <BookingSection />
        <TestimonialsSection />
        <BlogSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
