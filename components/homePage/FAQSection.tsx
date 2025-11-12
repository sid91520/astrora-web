import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/packages/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is a birth chart and why is it important?",
    answer:
      "A birth chart, also known as a natal chart, is a snapshot of the sky at the exact moment and location of your birth. It maps the positions of the planets, sun, and moon, revealing your unique cosmic blueprint. This chart provides deep insights into your personality, strengths, challenges, and life purpose.",
  },
  {
    question: "How accurate are daily horoscopes?",
    answer:
      "Daily horoscopes provide general guidance based on sun signs and current planetary transits. While they offer valuable insights, personalized readings based on your complete birth chart are significantly more accurate and specific to your individual circumstances.",
  },
  {
    question: "What's the difference between Vedic and Western astrology?",
    answer:
      "Western astrology uses the tropical zodiac based on the seasons, while Vedic astrology uses the sidereal zodiac based on fixed star positions. Both systems are valid and offer unique insights. Our astrologers are trained in both traditions and can provide readings in your preferred system.",
  },
  {
    question: "How often should I get an astrology reading?",
    answer:
      "It depends on your needs. Many clients benefit from an annual forecast at the beginning of each year, with additional consultations during major life transitions or when facing important decisions. Monthly lunar readings are also popular for ongoing guidance.",
  },
  {
    question: "Can astrology predict the future?",
    answer:
      "Astrology reveals cosmic energies and potential outcomes based on planetary movements. Rather than fixed predictions, it provides insights into timing, opportunities, and challenges. You always have free will to make choices that shape your destiny.",
  },
  {
    question: "What information do I need for a birth chart reading?",
    answer:
      "For the most accurate reading, you'll need your exact birth date, time (to the minute if possible), and location (city and country). If you don't know your exact birth time, we can still provide valuable insights, though some aspects will be less precise.",
  },
  {
    question: "Are online readings as effective as in-person sessions?",
    answer:
      "Yes! Our online consultations are just as comprehensive and personalized as in-person sessions. We use video conferencing for a face-to-face connection, and you'll receive detailed written reports and charts via email after your session.",
  },
  {
    question: "How long does a typical reading session last?",
    answer:
      "Session lengths vary by service type. Birth chart readings typically last 60-90 minutes, while focused readings on specific topics (love, career) run 45-60 minutes. You'll have time for questions and discussion throughout the session.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-linear-to-b from-[#0d1836] to-[#0a1128] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">Have Questions?</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Frequently Asked
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Questions
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Find answers to common questions about our astrological services and
            readings.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border border-amber-500/20 rounded-xl px-6 data-[state=open]:border-amber-500/40 transition-colors"
              >
                <AccordionTrigger className="text-amber-50 hover:text-amber-300 text-left py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-amber-100/70 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center p-8 rounded-2xl bg-linear-to-br from-amber-500/10 to-transparent border border-amber-500/30">
            <h3 className="text-amber-50 text-xl mb-2 font-serif">
              Still have questions?
            </h3>
            <p className="text-amber-100/70 mb-4">
              Our team is here to help you understand your cosmic journey.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
            >
              Contact us for more information
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
