"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/packages/components/ui/card";
import { Label } from "@/packages/components/ui/label";
import { Input } from "@/packages/components/ui/input";
import { Textarea } from "@/packages/components/ui/textarea";
import { Button } from "@/packages/components/ui/button";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@cosmicguide.com",
      link: "mailto:hello@cosmicguide.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Celestial Ave, Star City, CA 90210",
      link: "#",
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-[#0a1128] relative overflow-hidden"
    >
      {/* Background Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-amber-200 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <MessageCircle className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">Get in Touch</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Contact
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Our Team
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Have questions or need guidance? Reach out to us and we'll
            illuminate your path.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card
                  key={index}
                  className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-linear-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <h3 className="text-amber-50 mb-1">{info.title}</h3>
                        <a
                          href={info.link}
                          className="text-amber-400/80 hover:text-amber-300 transition-colors text-sm"
                        >
                          {info.details}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Business Hours */}
            <Card className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20">
              <CardHeader>
                <CardTitle className="text-amber-50 text-lg font-serif">
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between text-amber-100/70">
                  <span>Monday - Friday</span>
                  <span className="text-amber-400">9AM - 7PM</span>
                </div>
                <div className="flex justify-between text-amber-100/70">
                  <span>Saturday</span>
                  <span className="text-amber-400">10AM - 5PM</span>
                </div>
                <div className="flex justify-between text-amber-100/70">
                  <span>Sunday</span>
                  <span className="text-amber-400">Closed</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20">
              <CardHeader>
                <CardTitle className="text-amber-50 text-2xl font-serif">
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="contact-name" className="text-amber-100">
                        Your Name
                      </Label>
                      <Input
                        id="contact-name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="contact-email" className="text-amber-100">
                        Email Address
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="contact-subject" className="text-amber-100">
                      Subject
                    </Label>
                    <Input
                      id="contact-subject"
                      placeholder="How can we help you?"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-amber-100">
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us what's on your mind..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50 min-h-[150px]"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg shadow-amber-500/30 py-6"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
