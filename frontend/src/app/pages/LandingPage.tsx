import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { PropertyCard } from "../components/PropertyCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  MessageSquare,
  Brain,
  Map,
  TrendingUp,
  Building,
  Users,
} from "lucide-react";
import { Link } from "react-router";

export function LandingPage() {
  const [aiInput, setAiInput] = useState("");

  const suggestionChips = [
    "Quiet apartment near tech hubs and cafés",
    "Family home with good schools nearby",
    "Investment property with high ROI potential",
    "Urban loft with vibrant nightlife access",
  ];

  const featuredProperties = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
      title: "Modern Luxury Villa with Pool",
      location: "Whitefield, Bangalore",
      price: "₹4.2 Cr",
      matchPercentage: 94,
      aiExplanation:
        "Perfect for remote work with excellent connectivity, quiet surroundings, and proximity to premium cafés and coworking spaces.",
      connectivity: "Excellent",
      schools: "Top Rated",
      internet: "Fiber 1Gbps",
      appreciation: "+12% YoY",
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1628012209120-d9db7abf7eab?w=1080",
      title: "Contemporary Urban Residence",
      location: "Indiranagar, Bangalore",
      price: "₹2.8 Cr",
      matchPercentage: 89,
      aiExplanation:
        "Ideal urban lifestyle with vibrant cafés, restaurants, and cultural hotspots within walking distance. Great for young professionals.",
      connectivity: "Good",
      schools: "Premium",
      internet: "Fiber 500Mbps",
      appreciation: "+9% YoY",
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=1080",
      title: "Minimalist Architectural Masterpiece",
      location: "Koramangala, Bangalore",
      price: "₹3.5 Cr",
      matchPercentage: 92,
      aiExplanation:
        "Blends modern design with tech ecosystem proximity. Perfect for startup founders and tech enthusiasts seeking inspiration.",
      connectivity: "Excellent",
      schools: "International",
      internet: "Fiber 1Gbps",
      appreciation: "+15% YoY",
    },
    {
      id: "4",
      image: "https://images.unsplash.com/photo-1680874261352-ed1ee3d1cf01?w=1080",
      title: "Elegant Minimalist Home",
      location: "HSR Layout, Bangalore",
      price: "₹1.9 Cr",
      matchPercentage: 87,
      aiExplanation:
        "Calm residential area with parks, quality schools, and growing infrastructure. Excellent for families prioritizing education.",
      connectivity: "Good",
      schools: "Top 10",
      internet: "Fiber 300Mbps",
      appreciation: "+10% YoY",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Tech Lead at Startup",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      quote:
        "The AI understood my remote work needs perfectly. Found my dream apartment in 2 days instead of 2 months.",
    },
    {
      name: "Rahul Mehta",
      role: "Investment Banker",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      quote:
        "Incredible locality insights helped me make a confident investment decision. The appreciation predictions were spot on.",
    },
    {
      name: "Anjali Desai",
      role: "Marketing Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      quote:
        "No more endless property listings. The AI chat felt like talking to a real estate expert who actually understood me.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge variant="secondary" className="px-4 py-1.5 border border-silver/30 bg-primary/5 text-primary">
                  <Sparkles className="w-3 h-3 mr-2" />
                  AI-Powered Intelligence
                </Badge>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl tracking-tight leading-tight">
                  Discover your perfect home with
                  <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                    AI precision
                  </span>
                </h1>
                <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Intelligent property discovery built for ambitious buyers and investors.
                  Get fast recommendations, local market context, and confidence in every decision.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-slate-100 border border-slate-200 p-5">
                  <div className="text-3xl font-semibold text-primary">92%</div>
                  <div className="text-sm text-slate-600">AI match accuracy</div>
                </div>
                <div className="rounded-3xl bg-primary/5 border border-primary/20 p-5">
                  <div className="text-3xl font-semibold text-primary">3200+</div>
                  <div className="text-sm text-slate-700">Properties analyzed</div>
                </div>
                <div className="rounded-3xl bg-slate-100 border border-slate-200 p-5">
                  <div className="text-3xl font-semibold text-primary">48h</div>
                  <div className="text-sm text-slate-600">Average shortlist time</div>
                </div>
                <div className="rounded-3xl bg-cyan-50 border border-cyan-100 p-5">
                  <div className="text-3xl font-semibold text-cyan-700">5★</div>
                  <div className="text-sm text-slate-600">Trusted experience</div>
                </div>
              </div>

              {/* AI Input Box */}
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-silver/20 to-silver-light/10 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                  <div className="relative flex gap-2 p-2 bg-card border border-silver/20 rounded-2xl shadow-lg">
                    <Input
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder="I work remotely and want a quiet premium apartment near cafés and tech hubs..."
                      className="flex-1 border-0 bg-transparent text-base h-12 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-slate-400"
                    />
                    <Button size="lg" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                      <Link to="/chat">
                        Start Discovery
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Suggestion Chips */}
                <div className="flex flex-wrap gap-2">
                  {suggestionChips.map((chip, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      onClick={() => setAiInput(chip)}
                      className="px-4 py-2 text-sm bg-primary/10 text-primary hover:bg-primary/20 rounded-full transition-colors"
                    >
                      {chip}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* AI Analysis Panel */}
                <div className="bg-card border border-silver/20 rounded-3xl p-6 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">AI Analysis</div>
                        <div className="font-medium">Understanding Your Preferences</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">Remote Work Friendly</Badge>
                        <Badge variant="secondary">Quiet Environment</Badge>
                        <Badge variant="secondary">Tech Ecosystem</Badge>
                        <Badge variant="secondary">Café Culture</Badge>
                      </div>
                    </div>

                    <div className="bg-accent/50 rounded-xl p-4 space-y-3">
                      <div className="text-sm">Top Match</div>
                      <div className="flex items-center gap-3">
                        <img
                          src="https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=400"
                          alt="Property"
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">Modern Villa, Whitefield</div>
                          <div className="text-xs text-muted-foreground">94% Match</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Stats */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-6 -right-6 bg-card border border-silver/30 rounded-2xl p-4 shadow-lg"
                >
                  <div className="text-2xl">94%</div>
                  <div className="text-xs text-muted-foreground">Match Score</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Property Showcase */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Premium Recommendations</h2>
            <p className="text-lg text-muted-foreground">
              Curated properties matched to your lifestyle and preferences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/chat">
                View All Recommendations
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-slate-950 text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-white">Intelligent Discovery Process</h2>
            <p className="text-base lg:text-lg text-slate-300 max-w-2xl mx-auto">
              Our AI doesn't just filter properties—it understands your lifestyle and finds
              homes that truly fit.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-silver/20 rounded-2xl p-8 space-y-4 hover:border-silver/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl">Conversational Understanding</h3>
              <p className="text-muted-foreground">
                Describe your needs naturally. Our AI extracts preferences like work style,
                commute needs, lifestyle priorities, and investment goals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-silver/20 rounded-2xl p-8 space-y-4 hover:border-silver/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Map className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl">Locality Intelligence</h3>
              <p className="text-muted-foreground">
                We analyze infrastructure quality, transport access, schools, hospitals,
                internet speed, and future development potential for every area.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-silver/20 rounded-2xl p-8 space-y-4 hover:border-silver/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl">Personalized Ranking</h3>
              <p className="text-muted-foreground">
                Properties are ranked with detailed explanations showing why each one matches
                your needs, complete with appreciation forecasts.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20 bg-accent/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Trusted by Home Seekers</h2>
            <p className="text-lg text-muted-foreground">
              Join thousands who found their perfect home with AI guidance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-card border border-silver/20 rounded-2xl p-8 space-y-6 hover:border-silver/40 transition-colors"
              >
                <p className="text-muted-foreground leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl mb-6">
              Ready to Find Your Perfect Home?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start your intelligent property discovery journey today. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/chat">Try AI Assistant</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-silver/20 py-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl tracking-tight">Intellistate</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered real estate intelligence for smarter property decisions.
              </p>
            </div>

            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/chat" className="hover:text-foreground transition-colors">
                    AI Assistant
                  </Link>
                </li>
                <li>
                  <Link to="/localities" className="hover:text-foreground transition-colors">
                    Localities
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="hover:text-foreground transition-colors">
                    Insights
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-silver/20 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Intellistate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
