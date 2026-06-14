import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  User,
  Bell,
  Shield,
  Heart,
  FileText,
  Calendar,
  LogOut,
  ChevronRight,
  Sparkles,
  MapPin,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & Security", icon: Shield },
  { id: "preferences", label: "AI Preferences", icon: Sparkles },
  { id: "reports", label: "Purchased Reports", icon: FileText },
  { id: "history", label: "Visit History", icon: Calendar },
];

const purchasedReports = [
  { id: "1", name: "Whitefield Market Analysis", date: "May 28, 2026", type: "Locality Report" },
  { id: "2", name: "Modern Luxury Villa — Full AI Report", date: "May 15, 2026", type: "Property Report" },
];

const visitHistory = [
  { id: "1", property: "Modern Luxury Villa", location: "Whitefield", date: "Jun 1, 2026", status: "Completed" },
  { id: "2", property: "Contemporary Urban Residence", location: "Indiranagar", date: "May 22, 2026", status: "Completed" },
  { id: "3", property: "Premium Sky Villa", location: "Koramangala", date: "Jun 7, 2026", status: "Upcoming" },
];

export function ProfileSettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState("profile");

  const [notifications, setNotifications] = useState({
    newRecommendations: true,
    priceDrops: true,
    visitReminders: true,
    marketUpdates: false,
    agentMessages: true,
  });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12 flex gap-8">
        {/* Sidebar */}
        <aside className="w-60 shrink-0 space-y-1">
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition-all ${active === id ? "bg-primary/8 text-primary border border-primary/15" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
          <Separator className="my-3" />
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm text-rose-500 hover:bg-rose-500/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </aside>

        {/* Main content */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 space-y-6"
        >
          {active === "profile" && (
            <>
              <h2 className="text-xl font-medium">Profile</h2>
              <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/50 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-medium">
                    {user?.name?.[0] ?? "A"}
                  </div>
                  <div>
                    <p className="font-medium">{user?.name ?? "Alex Morgan"}</p>
                    <p className="text-sm text-muted-foreground">{user?.email ?? "alex@example.com"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Full Name</label>
                    <Input defaultValue={user?.name ?? "Alex Morgan"} className="h-11 rounded-2xl" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Email Address</label>
                    <Input defaultValue={user?.email ?? "alex@example.com"} className="h-11 rounded-2xl" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Mobile</label>
                    <Input defaultValue="+91 98765 43210" className="h-11 rounded-2xl" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">City</label>
                    <Input defaultValue="Bangalore" className="h-11 rounded-2xl" />
                  </div>
                </div>
                <Button className="rounded-2xl">Save Changes</Button>
              </div>
            </>
          )}

          {active === "notifications" && (
            <>
              <h2 className="text-xl font-medium">Notification Preferences</h2>
              <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/50 space-y-5">
                {Object.entries(notifications).map(([key, val]) => {
                  const labels: Record<string, string> = {
                    newRecommendations: "New AI Recommendations",
                    priceDrops: "Price Drop Alerts",
                    visitReminders: "Visit Reminders",
                    marketUpdates: "Market Intelligence Updates",
                    agentMessages: "Agent Messages",
                  };
                  return (
                    <div key={key} className="flex items-center justify-between py-2">
                      <div>
                        <p className="text-sm font-medium">{labels[key]}</p>
                        <p className="text-xs text-muted-foreground">Via push and email</p>
                      </div>
                      <Switch
                        checked={val}
                        onCheckedChange={(v) => setNotifications((prev) => ({ ...prev, [key]: v }))}
                      />
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {active === "privacy" && (
            <>
              <h2 className="text-xl font-medium">Privacy & Security</h2>
              <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/50 space-y-4">
                {[
                  { label: "Change Password", desc: "Update your account password" },
                  { label: "Two-Factor Authentication", desc: "Add an extra layer of security" },
                  { label: "Download My Data", desc: "Export all your activity and preferences" },
                  { label: "Delete Account", desc: "Permanently remove your account and data", danger: true },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-muted/50 transition-all group"
                  >
                    <div className="text-left">
                      <p className={`text-sm font-medium ${item.danger ? "text-rose-500" : ""}`}>{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </button>
                ))}
              </div>
            </>
          )}

          {active === "preferences" && (
            <>
              <h2 className="text-xl font-medium">AI Preferences</h2>
              <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/50 space-y-5">
                <p className="text-sm text-muted-foreground">These preferences help the AI understand your lifestyle and recommend better properties.</p>
                <div className="space-y-3">
                  {["Remote-friendly workspaces", "Top-rated schools nearby", "Vibrant café culture", "Quiet residential", "Investment potential", "Easy airport access"].map((pref) => (
                    <label key={pref} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked={Math.random() > 0.4} className="accent-primary rounded" />
                      <span className="text-sm">{pref}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted-foreground">Preferred Budget Range</label>
                  <Input defaultValue="₹2 Cr – ₹5 Cr" className="h-11 rounded-2xl" />
                </div>
                <Button className="rounded-2xl">Update Preferences</Button>
              </div>
            </>
          )}

          {active === "reports" && (
            <>
              <h2 className="text-xl font-medium">Purchased Reports</h2>
              <div className="space-y-4">
                {purchasedReports.map((r) => (
                  <div key={r.id} className="p-5 rounded-3xl bg-muted/30 border border-silver/20/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.type} · {r.date}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl">Download</Button>
                  </div>
                ))}
              </div>
            </>
          )}

          {active === "history" && (
            <>
              <h2 className="text-xl font-medium">Visit History</h2>
              <div className="space-y-4">
                {visitHistory.map((v) => (
                  <div key={v.id} className="p-5 rounded-3xl bg-muted/30 border border-silver/20/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{v.property}</p>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {v.location} · {v.date}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className={v.status === "Upcoming" ? "text-blue-600" : "text-emerald-600"}
                    >
                      {v.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
