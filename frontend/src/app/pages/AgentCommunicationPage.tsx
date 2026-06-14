import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import {
  Send,
  Paperclip,
  Calendar,
  CheckCheck,
  Check,
  Shield,
  MessageSquare,
  Clock,
} from "lucide-react";

interface Message {
  id: string;
  from: "user" | "agent";
  text: string;
  time: string;
  read?: boolean;
}

const conversations = [
  {
    id: "1",
    agentCode: "AGT-4821",
    propertyRef: "Whitefield Villa",
    lastMessage: "I've shared the availability slots for this week.",
    time: "2h ago",
    unread: 2,
    active: true,
  },
  {
    id: "2",
    agentCode: "AGT-3301",
    propertyRef: "Indiranagar Residence",
    lastMessage: "Documents have been sent for your review.",
    time: "Yesterday",
    unread: 0,
    active: false,
  },
  {
    id: "3",
    agentCode: "AGT-7754",
    propertyRef: "Koramangala Sky Villa",
    lastMessage: "Visit confirmed for Saturday, 10 AM.",
    time: "3 days ago",
    unread: 0,
    active: false,
  },
];

const initialMessages: Message[] = [
  { id: "1", from: "agent", text: "Hello! I'm the listing representative for the Whitefield Villa property. How can I assist you today?", time: "10:02 AM", read: true },
  { id: "2", from: "user", text: "Hi! I'd like to schedule a visit for this weekend if possible.", time: "10:05 AM", read: true },
  { id: "3", from: "agent", text: "Absolutely! We have slots available on Saturday (10 AM, 2 PM) and Sunday (11 AM, 3 PM). Which works best for you?", time: "10:07 AM", read: true },
  { id: "4", from: "user", text: "Saturday 10 AM works perfectly for me.", time: "10:09 AM", read: true },
  { id: "5", from: "agent", text: "Great! I've locked in Saturday at 10 AM for you. You'll receive a confirmation shortly. Is there anything specific you'd like to know before the visit?", time: "10:11 AM", read: false },
];

export function AgentCommunicationPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [activeConv, setActiveConv] = useState("1");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg: Message = {
      id: Date.now().toString(),
      from: "user",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, msg]);
    setInput("");

    // Simulate agent reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          from: "agent",
          text: "Thank you for your message. I'll get back to you shortly with the details.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          read: false,
        },
      ]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden max-h-[calc(100vh-64px)]">
        {/* Conversation List */}
        <aside className="w-80 border-r border-silver/20/50 flex flex-col">
          <div className="p-5 border-b border-silver/20/50">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-primary" />
              <h2 className="font-medium">Agent Messages</h2>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <Shield className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <p className="text-xs text-amber-700 dark:text-amber-400">
                All communications are moderated for your safety.
              </p>
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-3 space-y-1">
              {conversations.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveConv(c.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all space-y-1.5 ${activeConv === c.id ? "bg-primary/8 border border-primary/15" : "hover:bg-muted/50"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                        {c.agentCode.slice(-2)}
                      </div>
                      <div>
                        <p className="text-xs font-medium">{c.agentCode}</p>
                        <p className="text-xs text-muted-foreground">{c.propertyRef}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-muted-foreground">{c.time}</span>
                      {c.unread > 0 && (
                        <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{c.lastMessage}</p>
                </button>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* Chat Area */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-silver/20/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">21</div>
              <div>
                <p className="font-medium text-sm">AGT-4821</p>
                <p className="text-xs text-muted-foreground">Whitefield Villa · Listing Representative</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs">
                <Calendar className="w-3.5 h-3.5" />
                Schedule Visit
              </Button>
              <Badge variant="secondary" className="gap-1 text-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                Active
              </Badge>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 px-6 py-6">
            <div className="space-y-4 max-w-2xl mx-auto">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-sm px-4 py-3 rounded-2xl text-sm leading-relaxed space-y-1 ${
                      msg.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted/50 border border-silver/20/40 rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className={`flex items-center gap-1 ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                      <span className={`text-xs ${msg.from === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                        {msg.time}
                      </span>
                      {msg.from === "user" && (
                        msg.read
                          ? <CheckCheck className="w-3 h-3 text-primary-foreground/60" />
                          : <Check className="w-3 h-3 text-primary-foreground/60" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="px-6 py-4 border-t border-silver/20/50">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              <button className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
                <Paperclip className="w-4 h-4" />
              </button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 h-11 rounded-2xl bg-muted/50 border-transparent focus:border-primary/30"
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim()}
                size="icon"
                className="w-11 h-11 rounded-2xl shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-2">
              Personal contact details are never shared. Communications are private and secure.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
