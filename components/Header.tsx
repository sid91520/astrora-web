import { Button } from "@/packages/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/packages/components/ui/sheet";
import { Star, Moon, Menu } from "lucide-react";

export function Header() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Zodiac Signs", href: "#zodiac" },
    { name: "Horoscope", href: "#horoscope" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a1128]/95 backdrop-blur-md border-b border-amber-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="relative">
              <Moon className="w-8 h-8 text-amber-400 group-hover:text-amber-300 transition-colors" />
              <Star className="w-4 h-4 text-amber-400 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <span className="font-serif text-amber-50 text-xl tracking-wide">
              Cosmic<span className="text-amber-400">Guide</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-amber-50/80 hover:text-amber-400 transition-colors text-sm tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg shadow-amber-500/30">
              Book Reading
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <SheetTitle>
                <Button variant="ghost" size="icon" className="text-amber-400">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTitle>
            </SheetTrigger>
            <SheetContent className="bg-[#0a1128] border-amber-500/20">
              <nav className="flex flex-col gap-6 mt-8 px-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-amber-50/80 hover:text-amber-400 transition-colors text-lg"
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 w-full">
                  Book Reading
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
