import { useState } from "react";
import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Heart,
  Share2,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Car,
  ArrowLeft,
  Calendar,
  MessageCircle,
  TrendingUp,
  Wifi,
  GraduationCap,
  Hospital,
  ShoppingBag,
  Coffee,
  Train,
  Sparkles,
  Check,
} from "lucide-react";

export function PropertyDetailPage() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const propertyImages = [
    "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1920",
    "https://images.unsplash.com/photo-1628012209120-d9db7abf7eab?w=1920",
    "https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=1920",
    "https://images.unsplash.com/photo-1638885930125-85350348d266?w=1920",
  ];

  const aiReasons = [
    {
      title: "Perfect for Remote Work",
      description:
        "High-speed fiber internet (1Gbps), dedicated home office space, and quiet neighborhood ideal for video calls and focused work.",
      match: 98,
    },
    {
      title: "Premium Café Culture",
      description:
        "Within 10 minutes walk of 12+ specialty cafés, coworking spaces, and artisanal coffee shops that match your lifestyle preferences.",
      match: 95,
    },
    {
      title: "Tech Ecosystem Access",
      description:
        "Located in the heart of Whitefield tech corridor with proximity to major IT parks, startup hubs, and innovation centers.",
      match: 92,
    },
    {
      title: "Strong Appreciation Potential",
      description:
        "Historical 12% YoY growth, upcoming metro connectivity, and planned commercial developments indicate continued value appreciation.",
      match: 89,
    },
  ];

  const amenities = [
    "Swimming Pool",
    "Fitness Center",
    "24/7 Security",
    "Power Backup",
    "Clubhouse",
    "Children's Play Area",
    "Landscaped Gardens",
    "Visitor Parking",
    "Rainwater Harvesting",
    "High-Speed Elevators",
  ];

  const nearbyPlaces = [
    { icon: Coffee, name: "Third Wave Coffee", distance: "0.3 km", type: "Café" },
    { icon: ShoppingBag, name: "Phoenix Marketcity", distance: "2.1 km", type: "Mall" },
    { icon: GraduationCap, name: "Delhi Public School", distance: "1.5 km", type: "School" },
    { icon: Hospital, name: "Columbia Asia Hospital", distance: "3.2 km", type: "Hospital" },
    { icon: Train, name: "Whitefield Metro (Upcoming)", distance: "1.8 km", type: "Transit" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16">
        {/* Back Button */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-4">
          <Button variant="ghost" asChild>
            <Link to="/chat">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Search
            </Link>
          </Button>
        </div>

        {/* Image Gallery */}
        <div className="relative h-[60vh] bg-black">
          <ImageWithFallback
            src={propertyImages[currentImageIndex]}
            alt="Property"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Floating Info Panel */}
          <div className="absolute bottom-8 left-8 right-8 lg:left-12 lg:right-12">
            <div className="max-w-[1400px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-background/95 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-silver/30"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-primary text-primary-foreground">94% Match</Badge>
                      <Badge variant="secondary">Premium</Badge>
                    </div>
                    <h1 className="text-3xl lg:text-4xl mb-2">
                      Modern Luxury Villa with Pool
                    </h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-5 h-5" />
                      <span className="text-lg">Whitefield, Bangalore</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="text-4xl">₹4.2 Cr</div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setIsSaved(!isSaved)}
                      >
                        <Heart
                          className={`w-5 h-5 transition-all ${
                            isSaved ? "fill-red-500 text-red-500" : ""
                          }`}
                        />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Share2 className="w-5 h-5" />
                      </Button>
                      <Button size="lg" className="flex-1 lg:w-auto">
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule Visit
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Image Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {propertyImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Key Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="bg-card border border-silver/20 rounded-xl p-4 text-center hover:border-silver/40 transition-colors">
                  <Bed className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl mb-1">4</div>
                  <div className="text-sm text-muted-foreground">Bedrooms</div>
                </div>
                <div className="bg-card border border-silver/20 rounded-xl p-4 text-center hover:border-silver/40 transition-colors">
                  <Bath className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl mb-1">5</div>
                  <div className="text-sm text-muted-foreground">Bathrooms</div>
                </div>
                <div className="bg-card border border-silver/20 rounded-xl p-4 text-center hover:border-silver/40 transition-colors">
                  <Maximize className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl mb-1">3,200</div>
                  <div className="text-sm text-muted-foreground">sq ft</div>
                </div>
                <div className="bg-card border border-silver/20 rounded-xl p-4 text-center hover:border-silver/40 transition-colors">
                  <Car className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl mb-1">2</div>
                  <div className="text-sm text-muted-foreground">Parking</div>
                </div>
              </div>

              {/* AI Match Reasoning */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl">Why This Property Matches You</h2>
                    <p className="text-sm text-muted-foreground">
                      AI-generated compatibility analysis
                    </p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {aiReasons.map((reason, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card border border-silver/20 rounded-xl p-6 hover:border-silver/40 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg">{reason.title}</h3>
                        <Badge variant="secondary">{reason.match}%</Badge>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {reason.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="amenities">Amenities</TabsTrigger>
                  <TabsTrigger value="location">Location</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div>
                    <h3 className="text-xl mb-4">About This Property</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Experience luxury living in this meticulously designed modern villa
                      featuring contemporary architecture, premium finishes, and smart home
                      integration. The property offers expansive living spaces with floor-to-ceiling
                      windows, a private pool, landscaped gardens, and state-of-the-art amenities.
                      Located in the prestigious Whitefield area, it provides the perfect blend of
                      tranquility and connectivity to Bangalore's tech corridor.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl mb-4">Key Features</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-5 h-5 text-primary" />
                        <span>Vastu Compliant</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-5 h-5 text-primary" />
                        <span>Gated Community</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-5 h-5 text-primary" />
                        <span>Smart Home Ready</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-5 h-5 text-primary" />
                        <span>Premium Fittings</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="amenities" className="mt-6">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-muted-foreground"
                      >
                        <Check className="w-5 h-5 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="location" className="space-y-6 mt-6">
                  <div className="bg-muted rounded-xl h-64 flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-muted-foreground" />
                  </div>

                  <div>
                    <h3 className="text-xl mb-4">Nearby Places</h3>
                    <div className="space-y-3">
                      {nearbyPlaces.map((place, index) => {
                        const Icon = place.icon;
                        return (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-card border border-silver/20 rounded-xl hover:border-silver/40 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="font-medium">{place.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {place.type}
                                </div>
                              </div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {place.distance}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Column - Sticky Actions */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Contact Card */}
                <div className="bg-card border border-silver/20 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg">Schedule a Visit</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect with our team to arrange a property viewing at your convenience.
                  </p>
                  <Button className="w-full" size="lg">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat with Agent
                  </Button>
                </div>

                {/* Infrastructure Score */}
                <div className="bg-card border border-silver/20 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg">Infrastructure Quality</h3>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Connectivity</span>
                        <span>Excellent</span>
                      </div>
                      <div className="h-2 bg-accent rounded-full overflow-hidden">
                        <div className="h-full w-[95%] bg-primary rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Schools</span>
                        <span>Top Rated</span>
                      </div>
                      <div className="h-2 bg-accent rounded-full overflow-hidden">
                        <div className="h-full w-[90%] bg-primary rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Internet</span>
                        <span>Fiber 1Gbps</span>
                      </div>
                      <div className="h-2 bg-accent rounded-full overflow-hidden">
                        <div className="h-full w-[100%] bg-primary rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Appreciation</span>
                        <span>+12% YoY</span>
                      </div>
                      <div className="h-2 bg-accent rounded-full overflow-hidden">
                        <div className="h-full w-[85%] bg-primary rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Market Insights */}
                <div className="bg-card border border-silver/20 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h3 className="text-lg">Market Insights</h3>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avg Price/sqft</span>
                      ₹13,125
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">1 Year Growth</span>
                      <span className="text-green-500 font-medium">+12.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">3 Year Forecast</span>
                      <span className="text-green-500 font-medium">+28%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
