import { Button } from "@/packages/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/packages/components/ui/card";
import { Star, Moon, Compass, Heart, Users, Sparkles } from "lucide-react";

const services = [
  {
    icon: Star,
    title: "Birth Chart Reading",
    description:
      "Comprehensive analysis of your natal chart revealing your cosmic blueprint, personality traits, and life purpose.",
    price: "$99",
    duration: "60 min",
    popular: true,
  },
  {
    icon: Heart,
    title: "Love & Relationship",
    description:
      "Discover compatibility insights, relationship dynamics, and guidance for your romantic journey.",
    price: "$79",
    duration: "45 min",
    popular: false,
  },
  {
    icon: Compass,
    title: "Career Guidance",
    description:
      "Astrological career counseling to help you find your professional path and unlock success.",
    price: "$89",
    duration: "50 min",
    popular: false,
  },
  {
    icon: Moon,
    title: "Lunar Phase Reading",
    description:
      "Harness the power of moon cycles for manifestation, release, and spiritual growth.",
    price: "$69",
    duration: "40 min",
    popular: false,
  },
  {
    icon: Users,
    title: "Synastry Analysis",
    description:
      "Deep dive into relationship compatibility by comparing two birth charts in detail.",
    price: "$129",
    duration: "75 min",
    popular: false,
  },
  {
    icon: Sparkles,
    title: "Annual Forecast",
    description:
      "Year-ahead predictions covering all life areas with monthly breakdowns and key dates.",
    price: "$149",
    duration: "90 min",
    popular: true,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 bg-[#0a1128] relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #d97706 1px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">Our Services</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Astrology
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Services & Readings
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Professional astrological consultations tailored to your unique
            needs and questions. Choose from our range of specialized services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group relative bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 hover:transform hover:-translate-y-2 overflow-hidden"
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 z-20">
                    <div className="px-3 py-1 rounded-full bg-linear-to-r from-amber-500 to-amber-600 text-white text-xs shadow-lg shadow-amber-500/30">
                      Popular
                    </div>
                  </div>
                )}

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-linear-to-br from-amber-500/0 to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                <CardHeader>
                  <div className="w-14 h-14 rounded-full bg-linear-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-amber-400 group-hover:text-amber-300" />
                  </div>
                  <CardTitle className="text-amber-50 text-xl font-serif">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-amber-400/60">
                    {service.duration} session
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-amber-100/70 leading-relaxed min-h-18">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-amber-500/20">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <div className="text-amber-400/60 text-sm">
                          Starting at
                        </div>
                        <div className="text-amber-50 text-3xl font-serif">
                          {service.price}
                        </div>
                      </div>
                      <div className="text-amber-400/60 text-sm">
                        per session
                      </div>
                    </div>

                    <Button className="w-full bg-linear-to-r from-amber-500/10 to-amber-600/10 hover:from-amber-500/20 hover:to-amber-600/20 text-amber-300 border border-amber-500/30 hover:border-amber-500/50">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-amber-100/60 mb-4">
            Not sure which service is right for you?
          </p>
          <Button
            variant="outline"
            className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10"
          >
            Schedule Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
