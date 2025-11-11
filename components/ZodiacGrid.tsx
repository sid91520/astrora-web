"use client";
import { useMemo, useState } from "react";

const zodiacSigns = [
  {
    name: "Aries",
    symbol: "♈",
    dates: "Mar 21 - Apr 19",
    element: "Fire",
    trait: "Bold & Ambitious",
  },
  {
    name: "Taurus",
    symbol: "♉",
    dates: "Apr 20 - May 20",
    element: "Earth",
    trait: "Reliable & Patient",
  },
  {
    name: "Gemini",
    symbol: "♊",
    dates: "May 21 - Jun 20",
    element: "Air",
    trait: "Curious & Adaptable",
  },
  {
    name: "Cancer",
    symbol: "♋",
    dates: "Jun 21 - Jul 22",
    element: "Water",
    trait: "Intuitive & Emotional",
  },
  {
    name: "Leo",
    symbol: "♌",
    dates: "Jul 23 - Aug 22",
    element: "Fire",
    trait: "Confident & Generous",
  },
  {
    name: "Virgo",
    symbol: "♍",
    dates: "Aug 23 - Sep 22",
    element: "Earth",
    trait: "Analytical & Practical",
  },
  {
    name: "Libra",
    symbol: "♎",
    dates: "Sep 23 - Oct 22",
    element: "Air",
    trait: "Diplomatic & Fair",
  },
  {
    name: "Scorpio",
    symbol: "♏",
    dates: "Oct 23 - Nov 21",
    element: "Water",
    trait: "Passionate & Resourceful",
  },
  {
    name: "Sagittarius",
    symbol: "♐",
    dates: "Nov 22 - Dec 21",
    element: "Fire",
    trait: "Optimistic & Free",
  },
  {
    name: "Capricorn",
    symbol: "♑",
    dates: "Dec 22 - Jan 19",
    element: "Earth",
    trait: "Disciplined & Ambitious",
  },
  {
    name: "Aquarius",
    symbol: "♒",
    dates: "Jan 20 - Feb 18",
    element: "Air",
    trait: "Innovative & Independent",
  },
  {
    name: "Pisces",
    symbol: "♓",
    dates: "Feb 19 - Mar 20",
    element: "Water",
    trait: "Compassionate & Artistic",
  },
];

type Star = {
  topPct: number;
  leftPct: number;
  opacity: number;
  glowPx: number;
  spreadPx: number;
};

// Simple deterministic PRNG (Mulberry32)
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateStars(count: number, seed = 1337): Star[] {
  const rand = mulberry32(seed);
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    const topPct = rand() * 100;
    const leftPct = rand() * 100;
    const opacity = rand() * 0.5 + 0.2;
    const glowPx = rand() * 3 + 1;
    const spreadPx = rand() * 2 + 1;
    stars.push({ topPct, leftPct, opacity, glowPx, spreadPx });
  }
  return stars;
}

export function ZodiacGrid() {
  const [hoveredSign, setHoveredSign] = useState<string | null>(null);

  // 👇 Deterministic star field computed once; identical on server & client
  const stars = useMemo(() => generateStars(50, 20241111), []);

  const getElementColor = (element: string) => {
    const colors = {
      Fire: "from-red-500/20 to-orange-500/20",
      Earth: "from-green-500/20 to-emerald-500/20",
      Air: "from-blue-500/20 to-cyan-500/20",
      Water: "from-indigo-500/20 to-purple-500/20",
    } as const;
    return (
      (colors as Record<string, string>)[element] ??
      "from-amber-500/20 to-amber-600/20"
    );
  };

  return (
    <section
      id="zodiac"
      className="py-20 bg-[#0d1836] relative overflow-hidden"
    >
      {/* Background Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((s, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-amber-200 rounded-full"
            style={{
              top: `${s.topPct}%`,
              left: `${s.leftPct}%`,
              opacity: s.opacity,
              boxShadow: `0 0 ${s.glowPx}px ${s.spreadPx}px rgba(251, 191, 36, 0.3)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <span className="text-4xl">✨</span>
            <span className="text-amber-300 text-sm">The Zodiac Wheel</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Explore the
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              12 Zodiac Signs
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Discover the unique characteristics, strengths, and cosmic
            influences of each zodiac sign. Find your sign and unlock
            personalized insights.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {zodiacSigns.map((sign) => (
            <div
              key={sign.name}
              onMouseEnter={() => setHoveredSign(sign.name)}
              onMouseLeave={() => setHoveredSign(null)}
              className="group relative cursor-pointer"
            >
              {/* Card */}
              <div className="relative p-6 rounded-2xl bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${getElementColor(
                    sign.element
                  )} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Shine Effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(45deg, transparent 30%, rgba(251, 191, 36, 0.3) 50%, transparent 70%)",
                    backgroundSize: "200% 200%",
                    animation:
                      hoveredSign === sign.name
                        ? "shine 1.5s ease-in-out"
                        : "none",
                  }}
                />

                <div className="relative z-10 text-center">
                  {/* Symbol */}
                  <div
                    className="text-6xl mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                    style={{
                      filter:
                        hoveredSign === sign.name
                          ? "drop-shadow(0 0 10px rgba(251, 191, 36, 0.6))"
                          : "none",
                    }}
                  >
                    {sign.symbol}
                  </div>

                  {/* Name */}
                  <h3 className="text-amber-50 text-xl mb-1 font-serif">
                    {sign.name}
                  </h3>

                  {/* Dates */}
                  <p className="text-amber-400/80 text-sm mb-2">{sign.dates}</p>

                  {/* Element */}
                  <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 mb-2">
                    <span className="text-amber-300 text-xs">
                      {sign.element}
                    </span>
                  </div>

                  {/* Trait */}
                  <p className="text-amber-100/60 text-sm">{sign.trait}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
}
