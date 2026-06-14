import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { PropertyCard } from "../components/PropertyCard";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Heart, SlidersHorizontal, GitCompare, Trash2 } from "lucide-react";
import { Link } from "react-router";

const savedProperties = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
    title: "Modern Luxury Villa with Pool",
    location: "Whitefield, Bangalore",
    price: "₹4.2 Cr",
    matchPercentage: 94,
    aiExplanation: "Perfect for remote work with excellent connectivity and quiet surroundings.",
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
    aiExplanation: "Vibrant café culture and cultural hotspots within walking distance.",
    connectivity: "Good",
    schools: "Premium",
    internet: "Fiber 500Mbps",
    appreciation: "+9% YoY",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?w=1080",
    title: "Serene Family Home",
    location: "Sarjapur Road, Bangalore",
    price: "₹3.5 Cr",
    matchPercentage: 85,
    aiExplanation: "Ideal for families with excellent schools, parks, and a safe neighbourhood.",
    connectivity: "Very Good",
    schools: "Excellent",
    internet: "Fiber 300Mbps",
    appreciation: "+8% YoY",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1080",
    title: "Premium Sky Villa",
    location: "Koramangala, Bangalore",
    price: "₹6.8 Cr",
    matchPercentage: 91,
    aiExplanation: "Sky-high living with panoramic city views and rooftop amenities.",
    connectivity: "Excellent",
    schools: "Top Rated",
    internet: "Fiber 2Gbps",
    appreciation: "+11% YoY",
  },
];

const sortOptions = ["Match Score", "Price: Low to High", "Price: High to Low", "Recently Saved"];

export function SavedPropertiesPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState("Match Score");

  const toggleSelect = (id: string) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start justify-between"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h1 className="text-3xl tracking-tight">Saved Properties</h1>
            </div>
            <p className="text-muted-foreground">{savedProperties.length} properties saved to your collection</p>
          </div>

          {selected.length >= 2 && (
            <Link to="/compare">
              <Button className="gap-2 rounded-2xl">
                <GitCompare className="w-4 h-4" />
                Compare {selected.length} Properties
              </Button>
            </Link>
          )}
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Sort by:</span>
            {sortOptions.map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={`text-sm px-3 py-1.5 rounded-xl transition-all ${
                  sort === s
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {selected.length > 0 && (
            <button
              onClick={() => setSelected([])}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-rose-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear selection
            </button>
          )}
        </motion.div>

        {/* Select hint */}
        {selected.length === 0 && (
          <p className="text-xs text-muted-foreground">
            Tip: Select 2–4 properties to compare them side-by-side.
          </p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {savedProperties.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="relative"
            >
              {/* Select overlay */}
              <button
                onClick={() => toggleSelect(p.id)}
                className={`absolute top-4 left-4 z-10 w-6 h-6 rounded-full border-2 transition-all ${
                  selected.includes(p.id)
                    ? "bg-primary border-primary"
                    : "bg-background/70 backdrop-blur border-silver/20"
                }`}
              >
                {selected.includes(p.id) && (
                  <span className="text-primary-foreground text-xs flex items-center justify-center w-full h-full">✓</span>
                )}
              </button>
              <PropertyCard {...p} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
