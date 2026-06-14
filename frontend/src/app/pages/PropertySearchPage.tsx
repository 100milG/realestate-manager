import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { PropertyCard } from "../components/PropertyCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Slider } from "../components/ui/slider";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import {
  Sparkles,
  Search,
  Map,
  SlidersHorizontal,
  MapPin,
  X,
} from "lucide-react";
import { Link } from "react-router";

const properties = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
    title: "Modern Luxury Villa with Pool",
    location: "Whitefield, Bangalore",
    price: "₹4.2 Cr",
    matchPercentage: 94,
    aiExplanation: "Perfect for remote work with excellent connectivity, quiet surroundings, and proximity to premium cafés.",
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
    aiExplanation: "Vibrant café culture, cultural hotspots within walking distance. Great for young professionals.",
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
    aiExplanation: "Ideal for families with excellent schools, parks, and a safe, quiet neighbourhood.",
    connectivity: "Very Good",
    schools: "Excellent",
    internet: "Fiber 300Mbps",
    appreciation: "+8% YoY",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1080",
    title: "Investment Apartment",
    location: "Electronic City, Bangalore",
    price: "₹1.6 Cr",
    matchPercentage: 78,
    aiExplanation: "High ROI potential with tech park proximity and strong rental demand from IT professionals.",
    connectivity: "Excellent",
    schools: "Good",
    internet: "Fiber 1Gbps",
    appreciation: "+14% YoY",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1080",
    title: "Premium Sky Villa",
    location: "Koramangala, Bangalore",
    price: "₹6.8 Cr",
    matchPercentage: 91,
    aiExplanation: "Sky-high living with panoramic city views, rooftop amenities, and vibrant urban access.",
    connectivity: "Excellent",
    schools: "Top Rated",
    internet: "Fiber 2Gbps",
    appreciation: "+11% YoY",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1080",
    title: "Gated Community Villa",
    location: "Hebbal, Bangalore",
    price: "₹5.1 Cr",
    matchPercentage: 82,
    aiExplanation: "Premium gated community with clubhouse, pool, and quick airport access. Family-oriented.",
    connectivity: "Good",
    schools: "Premium",
    internet: "Fiber 500Mbps",
    appreciation: "+10% YoY",
  },
];

const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK"];
const localities = ["Whitefield", "Indiranagar", "Koramangala", "HSR Layout", "Sarjapur Road", "Electronic City", "Hebbal"];

export function PropertySearchPage() {
  const [query, setQuery] = useState("");
  const [mapView, setMapView] = useState(false);
  const [selectedBhk, setSelectedBhk] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedLocalities, setSelectedLocalities] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(true);

  const toggleBhk = (b: string) =>
    setSelectedBhk((prev) => prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]);

  const toggleLocality = (l: string) =>
    setSelectedLocalities((prev) => prev.includes(l) ? prev.filter((x) => x !== l) : [...prev, l]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Search Header */}
      <div className="border-b border-silver/20/50 bg-background/80 backdrop-blur-xl sticky top-16 z-30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by locality, project, or landmark..."
              className="pl-12 h-12 text-base rounded-2xl bg-muted/50 border-transparent focus:border-primary/30"
            />
          </div>
          <Link to="/chat">
            <Button className="h-12 px-6 rounded-2xl bg-primary text-primary-foreground gap-2 whitespace-nowrap">
              <Sparkles className="w-4 h-4" />
              AI Discovery
            </Button>
          </Link>
          <Button
            variant="outline"
            className="h-12 px-4 rounded-2xl gap-2"
            onClick={() => setShowFilters((v) => !v)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>
          <div className="flex items-center gap-2">
            <Label htmlFor="map-toggle" className="text-sm text-muted-foreground whitespace-nowrap">
              Map View
            </Label>
            <Switch id="map-toggle" checked={mapView} onCheckedChange={setMapView} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Filters Sidebar */}
        {showFilters && (
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-72 shrink-0 space-y-8"
          >
            {/* BHK */}
            <div>
              <p className="text-sm font-medium mb-3">Configuration</p>
              <div className="flex flex-wrap gap-2">
                {bhkOptions.map((b) => (
                  <button
                    key={b}
                    onClick={() => toggleBhk(b)}
                    className={`px-4 py-2 rounded-xl text-sm border transition-all ${
                      selectedBhk.includes(b)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-silver/20/60 text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <p className="text-sm font-medium mb-3">Price Range</p>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                min={0}
                max={100}
                step={5}
                className="mb-3"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₹{(priceRange[0] * 100000).toLocaleString("en-IN")}</span>
                <span>₹{(priceRange[1] * 100000).toLocaleString("en-IN")}+</span>
              </div>
            </div>

            {/* Localities */}
            <div>
              <p className="text-sm font-medium mb-3">Localities</p>
              <div className="space-y-2">
                {localities.map((l) => (
                  <label key={l} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedLocalities.includes(l)}
                      onChange={() => toggleLocality(l)}
                      className="accent-primary rounded"
                    />
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {l}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* AI Match Score */}
            <div>
              <p className="text-sm font-medium mb-3">Minimum AI Match</p>
              <div className="flex gap-2">
                {[70, 80, 90].map((score) => (
                  <button
                    key={score}
                    className="flex-1 py-2 rounded-xl text-xs border border-silver/20/60 text-muted-foreground hover:border-primary/50 transition-all"
                  >
                    {score}%+
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {mapView ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-6 h-[calc(100vh-220px)]"
            >
              {/* Map Placeholder */}
              <div className="flex-1 rounded-3xl bg-muted/30 border border-silver/20/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-green-500/5" />
                <div className="text-center space-y-3 z-10">
                  <Map className="w-12 h-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground text-sm">Interactive map view</p>
                  <p className="text-xs text-muted-foreground/60">Connect a maps API to enable</p>
                </div>
                {/* Fake pins */}
                {[
                  { top: "30%", left: "40%" },
                  { top: "55%", left: "60%" },
                  { top: "45%", left: "25%" },
                  { top: "65%", left: "45%" },
                ].map((pos, i) => (
                  <div
                    key={i}
                    style={{ top: pos.top, left: pos.left }}
                    className="absolute w-8 h-8 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center"
                  >
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
              {/* Listing column */}
              <div className="w-96 overflow-y-auto space-y-4 pr-1">
                {properties.slice(0, 4).map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <PropertyCard {...p} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="text-foreground font-medium">{properties.length}</span> properties
                </p>
                <div className="flex items-center gap-2">
                  {selectedBhk.map((b) => (
                    <Badge key={b} variant="secondary" className="gap-1">
                      {b}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => toggleBhk(b)} />
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {properties.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <PropertyCard {...p} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
