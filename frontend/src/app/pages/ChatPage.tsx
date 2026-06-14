import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "../components/Navbar";
import { PropertyCard } from "../components/PropertyCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Sparkles,
  Send,
  Plus,
  MapPin,
  TrendingUp,
  Building,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PropertyType {
  id: string;
  image: string;
  title: string;
  location: string;
  price: string;
  matchPercentage: number;
  aiExplanation: string;
  connectivity?: string;
  schools?: string;
  internet?: string;
  appreciation?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  properties?: PropertyType[];
  timestamp: Date;
}

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI real estate consultant. I'm here to help you find the perfect home based on your lifestyle, work needs, and preferences. Tell me about what you're looking for, and I'll provide intelligent recommendations.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const conversations = [
    { id: "1", title: "Remote work apartment search", date: "Today" },
    { id: "2", title: "Family home in Whitefield", date: "Yesterday" },
    { id: "3", title: "Investment properties", date: "May 25" },
  ];

  const quickSuggestions = [
    "Show me properties near tech parks",
    "What's the appreciation potential?",
    "Compare top 3 matches",
    "Schedule a visit",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Based on your preference for remote work and quiet environments near cafés, I've analyzed properties in tech-friendly localities. Here are my top recommendations that match your lifestyle:",
        properties: [
          {
            id: "1",
            image: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?w=1080",
            title: "Modern Luxury Villa with Pool",
            location: "Whitefield, Bangalore",
            price: "₹4.2 Cr",
            matchPercentage: 94,
            aiExplanation:
              "Perfect for remote work with excellent connectivity, quiet surroundings, and proximity to premium cafés.",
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
              "Vibrant café culture and cultural hotspots within walking distance.",
            connectivity: "Good",
            schools: "Premium",
            internet: "Fiber 500Mbps",
            appreciation: "+9% YoY",
          },
        ],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 flex mt-20 overflow-hidden">
        {/* Sidebar - Conversation History */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-r border-silver/20 bg-card/50 hidden lg:block"
            >
              <div className="p-4 space-y-4">
                <Button className="w-full justify-start" size="lg">
                  <Plus className="w-4 h-4 mr-2" />
                  New Conversation
                </Button>

                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground px-3 py-2">
                    Recent Conversations
                  </div>
                  {conversations.map((conv) => (
                    <button
                      key={conv.id}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm"
                    >
                      <div className="line-clamp-1 mb-1">{conv.title}</div>
                      <div className="text-xs text-muted-foreground">{conv.date}</div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Toggle Sidebar */}
          <div className="p-4 border-b border-silver/20 flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex"
            >
              {sidebarOpen ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </Button>
            <div>
              <h2 className="text-lg">AI Real Estate Assistant</h2>
              <p className="text-sm text-muted-foreground">
                Intelligent property discovery and consultation
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-8" ref={scrollRef}>
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm p-4"
                        : "space-y-4"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-4">
                          <p className="text-foreground leading-relaxed">{message.content}</p>

                          {message.properties && message.properties.length > 0 && (
                            <div className="grid sm:grid-cols-2 gap-4 pt-2">
                              {message.properties.map((property) => (
                                <PropertyCard key={property.id} {...property} />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {message.role === "user" && <p>{message.content}</p>}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex gap-1 items-center py-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-silver/20 p-4 lg:p-6 bg-card/50 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto space-y-3">
              {/* Quick Suggestions */}
              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-2">
                  {quickSuggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setInput(suggestion)}
                      className="text-xs"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              )}

              {/* Input Box */}
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Describe your ideal home, lifestyle needs, or ask about properties..."
                    className="h-12 pr-12 bg-background"
                  />
                </div>
                <Button
                  size="lg"
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="h-12 px-6"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                AI recommendations are for guidance. Always verify details independently.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Contextual Info */}
        <aside className="w-80 border-l border-silver/20 bg-card/50 p-6 space-y-6 hidden xl:block overflow-y-auto">
          <div>
            <h3 className="text-sm mb-3">Your Preferences</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Remote Work</Badge>
              <Badge variant="secondary">Quiet Area</Badge>
              <Badge variant="secondary">Cafés Nearby</Badge>
              <Badge variant="secondary">Tech Hubs</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm">Locality Insights</h3>
            <div className="bg-accent/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Whitefield</span>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Connectivity</span>
                  <span className="text-foreground">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span>Tech Ecosystem</span>
                  <span className="text-foreground">High Density</span>
                </div>
                <div className="flex justify-between">
                  <span>Internet</span>
                  <span className="text-foreground">Fiber 1Gbps</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm">Market Trends</h3>
            <div className="bg-accent/50 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Price Appreciation</span>
              </div>
              <div className="text-2xl">+12.3%</div>
              <p className="text-xs text-muted-foreground">Year over year growth</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
