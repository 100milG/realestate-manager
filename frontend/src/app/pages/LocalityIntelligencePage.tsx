import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Badge } from "../components/ui/badge";
import {
  Wifi,
  School,
  Hospital,
  Train,
  TrendingUp,
  MapPin,
  Sparkles,
  Sun,
  Building,
  ShoppingBag,
  Star,
  ChevronRight,
} from "lucide-react";

const localities = [
  { name: "Whitefield", score: 92 },
  { name: "Indiranagar", score: 88 },
  { name: "Koramangala", score: 91 },
  { name: "HSR Layout", score: 85 },
  { name: "Sarjapur Road", score: 79 },
  { name: "Electronic City", score: 83 },
];

const infraCards = [
  {
    icon: Train,
    title: "Transport Access",
    value: "Excellent",
    detail: "Metro line 2 km away, 4 bus routes within 500m. Avg commute to CBD: 28 min.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    score: 90,
  },
  {
    icon: School,
    title: "Schools & Education",
    value: "Top Rated",
    detail: "12 schools within 3 km. Includes 3 CBSE and 2 IB schools. Average rating 4.6/5.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    score: 94,
  },
  {
    icon: Hospital,
    title: "Healthcare",
    value: "Premium",
    detail: "2 multi-specialty hospitals within 5 km. Average response time: 8 minutes.",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    score: 88,
  },
  {
    icon: Wifi,
    title: "Internet Quality",
    value: "Fiber 1Gbps",
    detail: "3 ISPs offering fiber. Avg speeds: 850 Mbps down, 400 Mbps up. 99.2% uptime.",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    score: 97,
  },
  {
    icon: TrendingUp,
    title: "Appreciation",
    value: "+12% YoY",
    detail: "3-year CAGR of 10.4%. Demand outpacing supply. 18 new projects in pipeline.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    score: 86,
  },
  {
    icon: Sun,
    title: "Lifestyle",
    value: "Vibrant",
    detail: "240+ restaurants, 40+ cafés, 8 parks, 3 multiplexes. Walk score: 72/100.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    score: 89,
  },
  {
    icon: Building,
    title: "Future Developments",
    value: "High Activity",
    detail: "Outer Ring Road widening, new metro corridor Phase 3, and 2 IT parks approved.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    score: 91,
  },
  {
    icon: ShoppingBag,
    title: "Retail & Commerce",
    value: "Well Served",
    detail: "2 malls, 6 supermarkets, and daily convenience within 1 km radius.",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    score: 84,
  },
];

export function LocalityIntelligencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <MapPin className="w-3 h-3" />
            Locality Intelligence
          </Badge>
          <h1 className="text-4xl tracking-tight">Explore Localities</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Deep AI-powered analysis of infrastructure, lifestyle, and investment potential for every neighbourhood.
          </p>
        </motion.div>

        {/* Locality Selector */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-3"
        >
          {localities.map((l, i) => (
            <button
              key={l.name}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl border transition-all ${
                i === 0
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-silver/20/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>{l.name}</span>
              <span className={`text-xs font-medium ${i === 0 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {l.score}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Overview + Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Overview */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-medium">Whitefield</h2>
                <p className="text-muted-foreground">East Bangalore, Karnataka</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= 4 ? "text-amber-500 fill-amber-500" : "text-muted-foreground"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">4.6 · 2,400+ reviews</span>
                </div>
              </div>
            </div>

            {/* AI Summary */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/5 to-violet-500/5 border border-primary/10 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI Locality Summary</span>
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                Whitefield is Bangalore's premier tech corridor — a self-contained urban ecosystem with world-class infrastructure, top-rated schools, and excellent metro connectivity. Property appreciation has outpaced city averages for 5 consecutive years. Ideal for IT professionals, families seeking premium schooling, and long-term investors. Future metro Phase 3 will further boost connectivity by 2027.
              </p>
            </div>

            {/* Overall Score */}
            <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/40">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Overall Locality Score</span>
                <span className="text-3xl font-light text-primary">92</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "92%" }} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Top 5% of all Bangalore localities</p>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-3xl bg-muted/30 border border-silver/20/50 overflow-hidden min-h-80 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-emerald-500/5" />
            <div className="text-center space-y-3 z-10">
              <MapPin className="w-10 h-10 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground text-sm">Interactive locality map</p>
              <p className="text-xs text-muted-foreground/60">Connect a maps API to enable</p>
            </div>
            {/* Decorative pins */}
            {[
              { top: "25%", left: "35%", label: "Metro" },
              { top: "50%", left: "55%", label: "School" },
              { top: "65%", left: "30%", label: "Hospital" },
              { top: "40%", left: "70%", label: "Mall" },
            ].map((p, i) => (
              <div
                key={i}
                style={{ top: p.top, left: p.left }}
                className="absolute flex flex-col items-center gap-1"
              >
                <div className="w-7 h-7 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center">
                  <MapPin className="w-3 h-3 text-primary" />
                </div>
                <span className="text-xs bg-background/80 backdrop-blur px-2 py-0.5 rounded-full border border-silver/20/50 text-foreground">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Infrastructure Cards */}
        <div>
          <h2 className="text-xl font-medium mb-6">Infrastructure Intelligence</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {infraCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="p-5 rounded-3xl bg-muted/30 border border-silver/20/50 hover:border-silver/20 transition-all space-y-4 group cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{card.title}</p>
                    <p className="font-medium text-sm">{card.value}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Score</span>
                      <span className="text-xs font-medium">{card.score}/100</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1">
                      <div className={`h-1 rounded-full ${card.bg.replace("/10", "")} bg-current ${card.color}`} style={{ width: `${card.score}%`, opacity: 0.7 }} />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{card.detail}</p>
                  <div className={`flex items-center gap-1 text-xs ${card.color} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    <span>View details</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
