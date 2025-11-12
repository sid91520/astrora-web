"use client";
import { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/packages/components/ui/card";
import { Label } from "@/packages/components/ui/label";
import { Input } from "@/packages/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/packages/components/ui/select";
import { Textarea } from "@/packages/components/ui/textarea";
import { Button } from "@/packages/components/ui/button";

export function BookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking submitted:", formData);
    // Handle form submission
  };

  return (
    <section className="py-20 bg-[#0d1836] relative overflow-hidden">
      {/* Background Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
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
            <Calendar className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">Book Your Reading</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Schedule Your
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Consultation
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Take the first step toward cosmic clarity. Book a personalized
            session with our expert astrologers.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20">
            <CardHeader>
              <CardTitle className="text-amber-50 text-2xl font-serif">
                Consultation Booking Form
              </CardTitle>
              <CardDescription className="text-amber-400/60">
                Fill in your details and we'll confirm your appointment within
                24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-amber-400" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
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
                    <Label
                      htmlFor="email"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-amber-400" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-amber-400" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50"
                      required
                    />
                  </div>

                  {/* Service */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="service"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-amber-400" />
                      Service Type
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData({ ...formData, service: value })
                      }
                    >
                      <SelectTrigger className="bg-[#0a1128] border-amber-500/30 text-amber-50 focus:border-amber-500/50">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a2847] border-amber-500/30">
                        <SelectItem value="birth-chart">
                          Birth Chart Reading
                        </SelectItem>
                        <SelectItem value="love">
                          Love & Relationship
                        </SelectItem>
                        <SelectItem value="career">Career Guidance</SelectItem>
                        <SelectItem value="lunar">
                          Lunar Phase Reading
                        </SelectItem>
                        <SelectItem value="synastry">
                          Synastry Analysis
                        </SelectItem>
                        <SelectItem value="annual">Annual Forecast</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="date"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <Calendar className="w-4 h-4 text-amber-400" />
                      Preferred Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="bg-[#0a1128] border-amber-500/30 text-amber-50 focus:border-amber-500/50"
                      required
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="time"
                      className="text-amber-100 flex items-center gap-2"
                    >
                      <Clock className="w-4 h-4 text-amber-400" />
                      Preferred Time
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) =>
                        setFormData({ ...formData, time: value })
                      }
                    >
                      <SelectTrigger className="bg-[#0a1128] border-amber-500/30 text-amber-50 focus:border-amber-500/50">
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a2847] border-amber-500/30">
                        <SelectItem value="9am">9:00 AM - 10:00 AM</SelectItem>
                        <SelectItem value="11am">
                          11:00 AM - 12:00 PM
                        </SelectItem>
                        <SelectItem value="2pm">2:00 PM - 3:00 PM</SelectItem>
                        <SelectItem value="4pm">4:00 PM - 5:00 PM</SelectItem>
                        <SelectItem value="6pm">6:00 PM - 7:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-amber-100">
                    Additional Information (Optional)
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your concerns or what you'd like to focus on during the consultation..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="bg-[#0a1128] border-amber-500/30 text-amber-50 placeholder:text-amber-100/30 focus:border-amber-500/50 min-h-[120px]"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg shadow-amber-500/30 py-6"
                >
                  Confirm Booking
                </Button>

                <p className="text-amber-100/50 text-sm text-center">
                  By booking, you agree to our terms of service and privacy
                  policy.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
