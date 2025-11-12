import { Star, Moon, Sparkles, Compass } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: Star,
      title: "Ancient Wisdom",
      description:
        "Drawing from thousands of years of astrological knowledge and celestial observations.",
    },
    {
      icon: Moon,
      title: "Personalized Readings",
      description:
        "Tailored insights based on your unique birth chart and cosmic alignment.",
    },
    {
      icon: Sparkles,
      title: "Expert Guidance",
      description:
        "Professional astrologers with decades of experience in cosmic interpretation.",
    },
    {
      icon: Compass,
      title: "Life Navigation",
      description:
        "Practical advice to help you navigate love, career, health, and spirituality.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-linear-to-b from-[#0a1128] to-[#0d1836] relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #d97706 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <Star className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">About Our Practice</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Illuminating Your Path with
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Celestial Wisdom
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg leading-relaxed">
            For over two decades, we've helped seekers understand their cosmic
            blueprint and unlock their true potential. Our approach combines
            traditional astrology with modern insights, providing you with
            accurate, meaningful guidance for life's journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-linear-to-b from-amber-500/5 to-transparent border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-linear-to-b from-amber-500/0 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-full bg-linear-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-amber-400 group-hover:text-amber-300" />
                  </div>

                  <h3 className="text-amber-50 text-xl mb-3 font-serif">
                    {feature.title}
                  </h3>
                  <p className="text-amber-100/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
