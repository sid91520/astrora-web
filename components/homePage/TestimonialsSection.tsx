import { Avatar, AvatarFallback } from "@/packages/components/ui/avatar";
import { Card, CardContent } from "@/packages/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Entrepreneur",
    rating: 5,
    text: "Dr. Morrison's birth chart reading was incredibly insightful. She helped me understand my career path and gave me the confidence to start my own business. A year later, I'm thriving!",
    initials: "SM",
  },
  {
    name: "James Rodriguez",
    role: "Software Engineer",
    rating: 5,
    text: "The accuracy of my daily horoscope readings is astounding. The guidance I receive has become an integral part of my decision-making process. Highly recommend!",
    initials: "JR",
  },
  {
    name: "Emma Thompson",
    role: "Artist",
    rating: 5,
    text: "The relationship compatibility reading saved my marriage. The insights we gained about our cosmic connection helped us understand each other on a deeper level. Forever grateful!",
    initials: "ET",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    rating: 5,
    text: "I was skeptical at first, but the annual forecast I received was spot-on. It prepared me for challenges and helped me seize opportunities I would have missed otherwise.",
    initials: "MC",
  },
  {
    name: "Olivia Parker",
    role: "Life Coach",
    rating: 5,
    text: "As a life coach myself, I appreciate the depth and professionalism of these readings. The lunar phase guidance has enhanced my spiritual practice tremendously.",
    initials: "OP",
  },
  {
    name: "David Kim",
    role: "Financial Advisor",
    rating: 5,
    text: "The career guidance reading gave me clarity during a difficult transition. The timing and advice were perfect. I've recommended this service to all my friends!",
    initials: "DK",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-linear-to-b from-[#0a1128] to-[#0d1836] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-amber-300 text-sm">Client Testimonials</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            What Our Clients
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Say About Us
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Join thousands of satisfied clients who have discovered clarity and
            direction through our astrological guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-amber-400/30" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-amber-100/70 leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-amber-500/20">
                  <Avatar className="w-12 h-12 bg-linear-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30">
                    <AvatarFallback className="bg-transparent text-amber-300">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-amber-50">{testimonial.name}</div>
                    <div className="text-amber-400/60 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-3 px-8 py-6 rounded-2xl bg-linear-to-br from-amber-500/10 to-transparent border border-amber-500/30">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <span className="text-amber-50 text-3xl font-serif">4.9/5.0</span>
            </div>
            <p className="text-amber-100/70">
              Average rating from 2,500+ reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
