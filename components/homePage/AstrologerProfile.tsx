import { Star, Award, Users, Calendar } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Button } from "@/packages/components/ui/button";

export function AstrologerProfile() {
  const achievements = [
    { icon: Award, label: "Certified Astrologer", value: "20+ Years" },
    { icon: Users, label: "Clients Helped", value: "10,000+" },
    { icon: Star, label: "Average Rating", value: "4.9/5.0" },
    { icon: Calendar, label: "Readings Done", value: "15,000+" },
  ];

  return (
    <section className="py-20 bg-linear-to-b from-[#0a1128] to-[#0d1836] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border-4 border-amber-500/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1719937075928-722048d5e491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb2xvZ2VyJTIwd29tYW4lMjBteXN0aWNhbHxlbnwxfHx8fDE3NjEyMTI2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Master Astrologer"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0a1128]/60 to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-linear-to-br from-amber-500 to-amber-600 rounded-2xl p-6 shadow-2xl shadow-amber-500/30 border border-amber-400/30">
                <div className="text-center">
                  <div className="text-white text-4xl font-serif mb-1">20+</div>
                  <div className="text-amber-50 text-sm">
                    Years of
                    <br />
                    Experience
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
                <Star className="w-4 h-4 text-amber-400" />
                <span className="text-amber-300 text-sm">
                  Meet Our Master Astrologer
                </span>
              </div>

              <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-4">
                Dr. Celestia
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
                  {" "}
                  Morrison
                </span>
              </h2>

              <p className="text-amber-400 text-lg mb-6">
                Vedic & Western Astrology Expert
              </p>

              <div className="space-y-4 text-amber-100/70 leading-relaxed mb-8">
                <p>
                  With over two decades of experience in both Vedic and Western
                  astrology, Dr. Morrison has guided thousands of individuals
                  through life's most challenging transitions and pivotal
                  moments.
                </p>
                <p>
                  Her unique approach combines ancient wisdom with modern
                  psychological insights, offering practical and transformative
                  guidance. She specializes in birth chart analysis,
                  relationship compatibility, and spiritual counseling.
                </p>
                <p>
                  Dr. Morrison holds certifications from the International
                  Academy of Astrology and has been featured in numerous
                  publications for her accurate predictions and compassionate
                  approach.
                </p>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-linear-to-br from-amber-500/10 to-transparent border border-amber-500/20"
                    >
                      <Icon className="w-6 h-6 text-amber-400 mb-2" />
                      <div className="text-amber-50 text-2xl font-serif mb-1">
                        {achievement.value}
                      </div>
                      <div className="text-amber-100/60 text-sm">
                        {achievement.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button className="bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg shadow-amber-500/30">
                Book a Session with Dr. Morrison
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
