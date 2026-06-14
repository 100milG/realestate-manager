import React from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { GitCompare, Sparkles, TrendingUp, Wifi, School, Train, Check, X } from "lucide-react";

const compareProperties = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
    title: "Modern Luxury Villa with Pool",
    location: "Whitefield, Bangalore",
    price: "₹4.2 Cr",
    matchPercentage: 94,
    bhk: "4 BHK",
    area: "3,200 sq ft",
    floor: "Ground + 2",
    connectivity: "Excellent",
    schools: "Top Rated",
    internet: "Fiber 1Gbps",
    appreciation: "+12% YoY",
    parking: true,
    pool: true,
    gym: true,
    clubhouse: true,
    security: "24/7",
    aiSummary: "Best match for families valuing space and quiet. Slightly farther from CBD but excellent infrastructure.",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1628012209120-d9db7abf7eab?w=1080",
    title: "Contemporary Urban Residence",
    location: "Indiranagar, Bangalore",
    price: "₹2.8 Cr",
    matchPercentage: 89,
    bhk: "3 BHK",
    area: "1,800 sq ft",
    floor: "7th Floor",
    connectivity: "Good",
    schools: "Premium",
    internet: "Fiber 500Mbps",
    appreciation: "+9% YoY",
    parking: true,
    pool: false,
    gym: true,
    clubhouse: false,
    security: "24/7",
    aiSummary: "Better price point with superior urban access. Smaller space but richer lifestyle ecosystem around it.",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1080",
    title: "Premium Sky Villa",
    location: "Koramangala, Bangalore",
    price: "₹6.8 Cr",
    matchPercentage: 91,
    bhk: "5 BHK",
    area: "4,500 sq ft",
    floor: "22nd Floor",
    connectivity: "Excellent",
    schools: "Top Rated",
    internet: "Fiber 2Gbps",
    appreciation: "+11% YoY",
    parking: true,
    pool: true,
    gym: true,
    clubhouse: true,
    security: "24/7 Concierge",
    aiSummary: "Ultra-premium option with the best views and amenities. Strong appreciation. Highest outlay.",
  },
];

const amenityRows: { label: string; key: keyof typeof compareProperties[0] }[] = [
  { label: "Parking", key: "parking" },
  { label: "Swimming Pool", key: "pool" },
  { label: "Gymnasium", key: "gym" },
  { label: "Clubhouse", key: "clubhouse" },
];

export function PropertyComparisonPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-primary" />
            <h1 className="text-3xl tracking-tight">Property Comparison</h1>
          </div>
          <p className="text-muted-foreground">Side-by-side analysis of {compareProperties.length} selected properties</p>
        </motion.div>

        {/* Images + Titles */}
        <div className="grid gap-6" style={{ gridTemplateColumns: `200px repeat(${compareProperties.length}, 1fr)` }}>
          <div />
          {compareProperties.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="space-y-3"
            >
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">{p.matchPercentage}% Match</Badge>
                <p className="font-medium leading-snug">{p.title}</p>
                <p className="text-sm text-muted-foreground">{p.location}</p>
                <p className="text-lg font-medium text-primary mt-1">{p.price}</p>
              </div>
            </motion.div>
          ))}

          {/* Spec rows */}
          {[
            { label: "Configuration", key: "bhk" as const },
            { label: "Area", key: "area" as const },
            { label: "Floor", key: "floor" as const },
            { label: "Security", key: "security" as const },
          ].map(({ label, key }) => (
            <React.Fragment key={label}>
              <div className="flex items-center text-sm text-muted-foreground py-4 border-t border-silver/20/40">
                {label}
              </div>
              {compareProperties.map((p) => (
                <div key={p.id + label} className="flex items-center text-sm py-4 border-t border-silver/20/40 font-medium">
                  {p[key] as string}
                </div>
              ))}
            </React.Fragment>
          ))}

          {/* Infrastructure rows */}
          {[
            { label: "Connectivity", key: "connectivity" as const, Icon: Train },
            { label: "Schools", key: "schools" as const, Icon: School },
            { label: "Internet", key: "internet" as const, Icon: Wifi },
            { label: "Appreciation", key: "appreciation" as const, Icon: TrendingUp },
          ].map(({ label, key, Icon }) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-4 border-t border-silver/20/40">
                <Icon className="w-4 h-4" />
                {label}
              </div>
              {compareProperties.map((p) => (
                <div key={p.id + label} className="flex items-center text-sm py-4 border-t border-silver/20/40 font-medium">
                  {p[key] as string}
                </div>
              ))}
            </React.Fragment>
          ))}

          {/* Amenities */}
          {amenityRows.map(({ label, key }) => (
            <React.Fragment key={label}>
              <div className="flex items-center text-sm text-muted-foreground py-4 border-t border-silver/20/40">
                {label}
              </div>
              {compareProperties.map((p) => (
                <div key={p.id + label} className="flex items-center py-4 border-t border-silver/20/40">
                  {p[key] ? (
                    <Check className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <X className="w-5 h-5 text-muted-foreground/40" />
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}

          {/* AI Comparison Summary */}
          <div className="flex items-start gap-2 text-sm text-muted-foreground pt-6 border-t border-silver/20/40">
            <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            AI Summary
          </div>
          {compareProperties.map((p) => (
            <div key={p.id + "-ai"} className="pt-6 border-t border-silver/20/40">
              <p className="text-sm text-muted-foreground leading-relaxed">{p.aiSummary}</p>
            </div>
          ))}

          {/* Actions */}
          <div />
          {compareProperties.map((p) => (
            <div key={p.id + "-action"} className="flex gap-2 pt-4">
              <Button variant="outline" size="sm" className="rounded-xl flex-1">Save</Button>
              <Button size="sm" className="rounded-xl flex-1">View</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
