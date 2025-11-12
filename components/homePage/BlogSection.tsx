import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/packages/components/ui/card";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Button } from "@/packages/components/ui/button";

const blogPosts = [
  {
    title: "Understanding Your Moon Sign: A Complete Guide",
    excerpt:
      "Discover how your moon sign influences your emotions, instincts, and subconscious patterns in daily life.",
    image:
      "https://images.unsplash.com/photo-1614089254151-676cc373b01e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b2RpYWMlMjBjb25zdGVsbGF0aW9uJTIwc3RhcnN8ZW58MXx8fHwxNzYxMjAxNTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Astrology Basics",
    date: "Oct 15, 2025",
    readTime: "5 min read",
  },
  {
    title: "Mercury Retrograde: What It Really Means",
    excerpt:
      "Demystifying the most talked-about astrological event and how to navigate its challenges successfully.",
    image:
      "https://images.unsplash.com/photo-1605703905070-24220ce7f693?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtaWMlMjBzcGFjZSUyMHN0YXJzJTIwbmVidWxhfGVufDF8fHx8MTc2MTIxMjY1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Planetary Transits",
    date: "Oct 18, 2025",
    readTime: "7 min read",
  },
  {
    title: "Tarot & Astrology: The Perfect Combination",
    excerpt:
      "Learn how combining tarot readings with astrological insights can deepen your spiritual practice.",
    image:
      "https://images.unsplash.com/photo-1612323272007-3e7c28f6eb05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJvdCUyMGNhcmRzJTIwYXN0cm9sb2d5fGVufDF8fHx8MTc2MTIxMjY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Spiritual Guidance",
    date: "Oct 20, 2025",
    readTime: "6 min read",
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-[#0d1836] relative overflow-hidden">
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
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm">Cosmic Wisdom Blog</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mb-6">
            Astrology Tips &
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">
              {" "}
              Insights
            </span>
          </h2>

          <p className="text-amber-100/70 text-lg">
            Explore our latest articles on astrology, spirituality, and cosmic
            guidance to deepen your understanding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="group bg-linear-to-b from-[#1a2847] to-[#0f1a2e] border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0f1a2e] to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-amber-500/90 text-white text-xs backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-center gap-4 text-amber-400/60 text-sm mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <CardTitle className="text-amber-50 text-xl font-serif group-hover:text-amber-300 transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription className="text-amber-100/60">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button
                  variant="ghost"
                  className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 p-0 h-auto group/btn"
                >
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10"
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
