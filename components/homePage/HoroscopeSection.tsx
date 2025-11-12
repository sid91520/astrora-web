import { Button } from "@/packages/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/packages/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/packages/components/ui/tabs";
import { Sparkles, TrendingUp, Heart, Briefcase, Activity } from "lucide-react";

const dailyHoroscopes = [
  {
    sign: "Aries",
    symbol: "♈",
    prediction:
      "Today brings exciting opportunities for personal growth. Mars energizes your communication sector, making it an ideal day to express your ideas boldly.",
    lucky: { number: 7, color: "Red", time: "2-4 PM" },
    areas: {
      love: 4,
      career: 5,
      health: 4,
    },
  },
  {
    sign: "Taurus",
    symbol: "♉",
    prediction:
      "Venus graces your financial house, bringing potential gains. Focus on long-term investments and trust your practical instincts today.",
    lucky: { number: 3, color: "Green", time: "10 AM-12 PM" },
    areas: {
      love: 5,
      career: 4,
      health: 3,
    },
  },
  {
    sign: "Gemini",
    symbol: "♊",
    prediction:
      "Mercury enhances your mental clarity. Perfect day for learning, networking, and sharing your innovative ideas with others.",
    lucky: { number: 5, color: "Yellow", time: "3-5 PM" },
    areas: {
      love: 3,
      career: 5,
      health: 4,
    },
  },
];

const weeklyHighlights = [
  {
    sign: "Cancer",
    symbol: "♋",
    prediction:
      "This week, the Moon illuminates your path toward emotional healing and family connections. Mid-week brings financial opportunities.",
    focus: "Relationships & Home",
  },
  {
    sign: "Leo",
    symbol: "♌",
    prediction:
      "The Sun empowers your creative endeavors this week. Take center stage and showcase your talents. Weekend favors romance.",
    focus: "Creativity & Recognition",
  },
  {
    sign: "Virgo",
    symbol: "♍",
    prediction:
      "Mercury supports detailed planning and organization. Perfect week to tackle projects requiring precision and analytical thinking.",
    focus: "Work & Wellness",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Sparkles
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-amber-400 fill-amber-400" : "text-amber-400/20"
          }`}
        />
      ))}
    </div>
  );
}

export function HoroscopeSection() {
  return (
    <section
      id="horoscope"
      className="py-20 bg-linear-to-b from-[#0d1836] to-[#0a1128] relative"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <span className="text-2xl">🌙</span>
            <span className="text-amber-300 text-sm">Your Cosmic Forecast</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Daily & Weekly
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Horoscope
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Get personalized astrological insights updated daily to guide your
            decisions and illuminate your path.
          </p>
        </div>

        <Tabs defaultValue="daily" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 bg-[#1a2847] border border-amber-500/20">
            <TabsTrigger
              value="daily"
              className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-300"
            >
              Daily Horoscope
            </TabsTrigger>
            <TabsTrigger
              value="weekly"
              className="data-[state=active]:bg-amber-500/20 data-[state=active]:text-amber-300"
            >
              Weekly Forecast
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dailyHoroscopes.map((horoscope) => (
                <Card
                  key={horoscope.sign}
                  className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{horoscope.symbol}</span>
                        <div>
                          <CardTitle className="text-amber-50">
                            {horoscope.sign}
                          </CardTitle>
                          <CardDescription className="text-amber-400/60">
                            Today's Reading
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-amber-100/70 leading-relaxed">
                      {horoscope.prediction}
                    </p>

                    <div className="space-y-3 pt-4 border-t border-amber-500/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-amber-100/60">
                          <Heart className="w-4 h-4 text-amber-400" />
                          <span className="text-sm">Love</span>
                        </div>
                        <StarRating rating={horoscope.areas.love} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-amber-100/60">
                          <Briefcase className="w-4 h-4 text-amber-400" />
                          <span className="text-sm">Career</span>
                        </div>
                        <StarRating rating={horoscope.areas.career} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-amber-100/60">
                          <Activity className="w-4 h-4 text-amber-400" />
                          <span className="text-sm">Health</span>
                        </div>
                        <StarRating rating={horoscope.areas.health} />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-amber-500/20">
                      <div className="text-center">
                        <div className="text-amber-400 text-sm mb-1">
                          Lucky #
                        </div>
                        <div className="text-amber-50">
                          {horoscope.lucky.number}
                        </div>
                      </div>
                      <div className="text-center border-x border-amber-500/20">
                        <div className="text-amber-400 text-sm mb-1">Color</div>
                        <div className="text-amber-50 text-sm">
                          {horoscope.lucky.color}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-amber-400 text-sm mb-1">Time</div>
                        <div className="text-amber-50 text-xs">
                          {horoscope.lucky.time}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button
                variant="outline"
                className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10"
              >
                View All 12 Signs
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weeklyHighlights.map((horoscope) => (
                <Card
                  key={horoscope.sign}
                  className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-4xl">{horoscope.symbol}</span>
                      <div>
                        <CardTitle className="text-amber-50">
                          {horoscope.sign}
                        </CardTitle>
                        <CardDescription className="text-amber-400/60">
                          This Week
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-amber-100/70 leading-relaxed">
                      {horoscope.prediction}
                    </p>

                    <div className="flex items-center gap-2 pt-4 border-t border-amber-500/20">
                      <TrendingUp className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-300 text-sm">
                        Focus: {horoscope.focus}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button
                variant="outline"
                className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10"
              >
                View All Weekly Forecasts
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
