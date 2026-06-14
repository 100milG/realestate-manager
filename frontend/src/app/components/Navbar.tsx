import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Sparkles, Menu, X, Moon, Sun, User, LogOut, Heart, MessageSquare, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import { useAuth } from "../context/AuthContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { isLoggedIn, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handler = () => setUserMenuOpen(false);
    const timerId = setTimeout(() => document.addEventListener("click", handler), 0);
    return () => {
      clearTimeout(timerId);
      document.removeEventListener("click", handler);
    };
  }, [userMenuOpen]);

  const publicNavItems = [
    { label: "Discover", href: "/" },
  ];

  const authedNavItems = [
    { label: "Discover", href: "/" },
    { label: "Search", href: "/search" },
    { label: "AI Assistant", href: "/chat" },
    { label: "Localities", href: "/localities" },
    { label: "Dashboard", href: "/dashboard" },
  ];

  const navItems = isLoggedIn ? authedNavItems : publicNavItems;

  const handleLogout = () => {
    logout();
    navigate("/");
    setUserMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-silver/20 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center transition-transform group-hover:scale-105">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg tracking-tight">Intellistate</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm transition-colors relative group ${
                  location.pathname === item.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {location.pathname === item.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[25px] left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden sm:flex rounded-full"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            {isLoggedIn ? (
              <>
                {/* Saved */}
                <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex rounded-full">
                  <Link to="/saved"><Heart className="h-4 w-4" /></Link>
                </Button>
                {/* Messages */}
                <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex rounded-full">
                  <Link to="/messages"><MessageSquare className="h-4 w-4" /></Link>
                </Button>

                {/* User avatar menu */}
                <div className="relative">
                  <button
                    onClick={(e) => { e.stopPropagation(); setUserMenuOpen((v) => !v); }}
                    className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium hover:bg-primary/20 transition-colors"
                  >
                    {user?.name?.[0] ?? "A"}
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.12 }}
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-0 top-12 w-52 bg-background/95 backdrop-blur-xl border border-silver/30 rounded-2xl shadow-lg overflow-hidden py-1"
                      >
                        <div className="px-4 py-3 border-b border-silver/20/50">
                          <p className="text-sm font-medium">{user?.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                        </div>
                        {[
                          { label: "Dashboard", href: "/dashboard", Icon: LayoutDashboard },
                          { label: "Saved Properties", href: "/saved", Icon: Heart },
                          { label: "Messages", href: "/messages", Icon: MessageSquare },
                          { label: "Profile & Settings", href: "/profile", Icon: User },
                        ].map(({ label, href, Icon }) => (
                          <Link
                            key={href}
                            to={href}
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                          >
                            <Icon className="w-4 h-4" />
                            {label}
                          </Link>
                        ))}
                        <div className="border-t border-silver/20/50 mt-1">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-500/5 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild className="hidden md:inline-flex text-sm">
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button asChild className="hidden md:inline-flex rounded-xl">
                  <Link to="/signup">Get Started</Link>
                </Button>
              </>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-silver/20 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-base hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {isLoggedIn ? (
                <div className="pt-4 border-t border-silver/20 space-y-3">
                  <Link to="/saved" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 text-muted-foreground hover:text-foreground">
                    <Heart className="w-4 h-4" /> Saved Properties
                  </Link>
                  <Link to="/messages" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 text-muted-foreground hover:text-foreground">
                    <MessageSquare className="w-4 h-4" /> Messages
                  </Link>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 text-muted-foreground hover:text-foreground">
                    <User className="w-4 h-4" /> Profile & Settings
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-2 py-2 text-rose-500 w-full"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-silver/20 space-y-3">
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
