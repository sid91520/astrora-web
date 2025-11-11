import { Separator } from "@/packages/components/ui/separator";
import {
  Moon,
  Star,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

export function Footer() {
  const footerLinks = {
    services: [
      { name: "Birth Chart Reading", href: "#services" },
      { name: "Love & Relationship", href: "#services" },
      { name: "Career Guidance", href: "#services" },
      { name: "Annual Forecast", href: "#services" },
    ],
    resources: [
      { name: "Daily Horoscope", href: "#horoscope" },
      { name: "Zodiac Signs", href: "#zodiac" },
      { name: "Blog & Articles", href: "#blog" },
      { name: "FAQ", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Astrologers", href: "#" },
      { name: "Testimonials", href: "#" },
      { name: "Contact", href: "#contact" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "Youtube" },
  ];

  return (
    <footer className="bg-[#050819] border-t border-amber-500/20 relative overflow-hidden">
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
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <a href="#home" className="flex items-center gap-2 mb-6 group">
                <div className="relative">
                  <Moon className="w-10 h-10 text-amber-400 group-hover:text-amber-300 transition-colors" />
                  <Star className="w-5 h-5 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
                </div>
                <span className="font-serif text-amber-50 text-2xl tracking-wide">
                  Cosmic<span className="text-amber-400">Guide</span>
                </span>
              </a>

              <p className="text-amber-100/60 mb-6 leading-relaxed max-w-sm">
                Illuminating your path with ancient wisdom and celestial
                guidance. Discover your cosmic blueprint and unlock your true
                potential.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-amber-100/70">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <a
                    href="mailto:hello@cosmicguide.com"
                    className="hover:text-amber-300 transition-colors text-sm"
                  >
                    hello@cosmicguide.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-amber-100/70">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <a
                    href="tel:+15551234567"
                    className="hover:text-amber-300 transition-colors text-sm"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
                <div className="flex items-center gap-3 text-amber-100/70">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-sm">
                    123 Celestial Ave, Star City, CA
                  </span>
                </div>
              </div>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="text-amber-50 mb-4 font-serif">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-amber-100/60 hover:text-amber-300 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="text-amber-50 mb-4 font-serif">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-amber-100/60 hover:text-amber-300 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-amber-50 mb-4 font-serif">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-amber-100/60 hover:text-amber-300 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-amber-500/20" />

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-amber-100/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} CosmicGuide. All rights reserved. |
            <a href="#" className="hover:text-amber-300 transition-colors ml-1">
              Privacy Policy
            </a>{" "}
            |
            <a href="#" className="hover:text-amber-300 transition-colors ml-1">
              Terms of Service
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center hover:bg-amber-500/20 hover:border-amber-500/40 transition-all group"
                >
                  <Icon className="w-5 h-5 text-amber-400 group-hover:text-amber-300" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-linear-to-t from-amber-500/5 to-transparent pointer-events-none" />
    </footer>
  );
}
