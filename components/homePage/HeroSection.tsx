import { Sparkles } from "lucide-react";
import { Button } from "@/packages/components/ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1605703905070-24220ce7f693?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtaWMlMjBzcGFjZSUyMHN0YXJzJTIwbmVidWxhfGVufDF8fHx8MTc2MTIxMjY1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cosmic background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#0a1128]/80 via-[#0a1128]/60 to-[#0a1128]" />
      </div>

      {/* Floating Stars */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-300 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">
              Unlock Your Cosmic Destiny
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl md:text-7xl text-amber-50 mb-6 leading-tight">
            Discover Your Path
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-amber-400 to-amber-500">
              Through the Stars
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-amber-100/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Experience personalized astrological insights, daily horoscopes, and
            spiritual guidance from expert astrologers. Your cosmic journey
            begins here.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-xl shadow-amber-500/30 px-8 py-6 text-lg group"
            >
              Get Your Horoscope
              <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200 px-8 py-6 text-lg backdrop-blur-sm"
            >
              Explore Zodiac Signs
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl text-amber-400 mb-2 font-serif">
                10K+
              </div>
              <div className="text-amber-100/60 text-sm">Happy Clients</div>
            </div>
            <div className="text-center border-x border-amber-500/20">
              <div className="text-3xl md:text-4xl text-amber-400 mb-2 font-serif">
                15+
              </div>
              <div className="text-amber-100/60 text-sm">
                Expert Astrologers
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl text-amber-400 mb-2 font-serif">
                98%
              </div>
              <div className="text-amber-100/60 text-sm">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-amber-400/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-amber-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}
