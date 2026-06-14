import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { PropertyCard } from "../components/PropertyCard";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import { useAuth } from "../context/AuthContext";
import {
  Sparkles,
  MessageSquare,
  Heart,
  Calendar,
  Clock,
  TrendingUp,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";

export function DashboardPage() {
  const { user } = useAuth();
  const savedProperties = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
      title: "Modern Luxury Villa with Pool",
      location: "Whitefield, Bangalore",
      price: "₹4.2 Cr",
      matchPercentage: 94,
      aiExplanation: "Perfect for remote work with excellent connectivity",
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
      aiExplanation: "Vibrant café culture and cultural hotspots nearby",
      connectivity: "Good",
      schools: "Premium",
      internet: "Fiber 500Mbps",
      appreciation: "+9% YoY",
    },
  ];

  const recentConversations = [
    {
      id: "1",
      title: "Remote work apartment search",
      preview: "Looking for a quiet place near tech hubs...",
      date: "2 hours ago",
    },
    {
      id: "2",
      title: "Family home in Whitefield",
      preview: "Need 3-4 BHK with good schools nearby...",
      date: "Yesterday",
    },
  ];

  const scheduledVisits = [
    {
      id: "1",
      property: "Modern Luxury Villa with Pool",
      location: "Whitefield, Bangalore",
      date: "Tomorrow, 10:00 AM",
      status: "confirmed",
    },
    {
      id: "2",
      property: "Contemporary Urban Residence",
      location: "Indiranagar, Bangalore",
      date: "May 30, 3:00 PM",
      status: "pending",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-8 lg:py-12">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="space-y-3">
                  <h1 className="text-3xl lg:text-4xl">Welcome back, {user?.name ?? "there"}!</h1>
                  <p className="text-lg text-muted-foreground">
                    Your AI assistant has found 3 new properties that match your preferences
                  </p>
                </div>
                <Button size="lg" asChild>
                  <Link to="/chat">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Continue Chat
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-silver/20 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="secondary">+2 today</Badge>
              </div>
              <div className="text-3xl mb-1">12</div>
              <div className="text-sm text-muted-foreground">Saved Properties</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-silver/20 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-3xl mb-1">5</div>
              <div className="text-sm text-muted-foreground">Active Conversations</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card border border-silver/20 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="secondary">1 tomorrow</Badge>
              </div>
              <div className="text-3xl mb-1">2</div>
              <div className="text-sm text-muted-foreground">Scheduled Visits</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card border border-silver/20 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-3xl mb-1">94%</div>
              <div className="text-sm text-muted-foreground">Top Match Score</div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* AI Recommendations */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl mb-1">AI Recommendations</h2>
                    <p className="text-sm text-muted-foreground">
                      Personalized matches based on your preferences
                    </p>
                  </div>
                  <Button variant="ghost" asChild>
                    <Link to="/chat">
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {savedProperties.map((property) => (
                    <PropertyCard key={property.id} {...property} />
                  ))}
                </div>
              </section>

              {/* Recent Conversations */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl">Recent Conversations</h2>
                  <Button variant="ghost" asChild>
                    <Link to="/chat">
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>

                <div className="space-y-3">
                  {recentConversations.map((conversation) => (
                    <Link
                      key={conversation.id}
                      to="/chat"
                      className="block bg-card border border-silver/20 rounded-xl p-6 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium">{conversation.title}</h3>
                        <div className="text-xs text-muted-foreground">
                          {conversation.date}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {conversation.preview}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Scheduled Visits */}
              <section>
                <h3 className="text-lg mb-4">Upcoming Visits</h3>
                <div className="space-y-3">
                  {scheduledVisits.map((visit) => (
                    <div
                      key={visit.id}
                      className="bg-card border border-silver/20 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-sm mb-1 line-clamp-1">
                            {visit.property}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span className="line-clamp-1">{visit.location}</span>
                          </div>
                        </div>
                        <Badge
                          variant={visit.status === "confirmed" ? "default" : "secondary"}
                          className="ml-2"
                        >
                          {visit.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{visit.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Your Preferences */}
              <section className="bg-card border border-silver/20 rounded-xl p-6 space-y-4">
                <h3 className="text-lg">Your Preferences</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Remote Work</Badge>
                  <Badge variant="secondary">Quiet Area</Badge>
                  <Badge variant="secondary">Cafés Nearby</Badge>
                  <Badge variant="secondary">Tech Hubs</Badge>
                  <Badge variant="secondary">Good Schools</Badge>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Update Preferences
                </Button>
              </section>

              {/* Market Insights */}
              <section className="bg-card border border-silver/20 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="text-lg">Market Trends</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Whitefield</span>
                      <span className="text-green-500">+12.3%</span>
                    </div>
                    <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-green-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Indiranagar</span>
                      <span className="text-green-500">+9.1%</span>
                    </div>
                    <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[60%] bg-green-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Koramangala</span>
                      <span className="text-green-500">+15.2%</span>
                    </div>
                    <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-green-500 rounded-full" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Year-over-year appreciation rates
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
