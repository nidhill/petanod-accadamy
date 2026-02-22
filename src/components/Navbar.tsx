import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-18 items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-bold text-xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <div className="h-9 w-9 rounded-xl flex items-center justify-center glow-primary"
            style={{ background: "linear-gradient(135deg, hsl(258 90% 66%), hsl(185 80% 50%))" }}>
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="gradient-text">Petanod Academy</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "text-sm font-medium transition-colors relative",
                location.pathname === l.to
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {l.label}
              {location.pathname === l.to && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "linear-gradient(90deg, hsl(258 90% 66%), hsl(185 80% 50%))" }} />
              )}
            </Link>
          ))}
          <Button asChild size="sm" className="rounded-full px-5"
            style={{ background: "linear-gradient(135deg, hsl(258 90% 66%), hsl(185 80% 50%))" }}>
            <Link to="/courses">Browse Courses</Link>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-border/50 px-6 py-5 flex flex-col gap-4 bg-background/95 backdrop-blur-xl">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={cn(
                "text-sm font-medium py-1.5",
                location.pathname === l.to ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild size="sm" className="w-fit rounded-full px-5"
            style={{ background: "linear-gradient(135deg, hsl(258 90% 66%), hsl(185 80% 50%))" }}>
            <Link to="/courses" onClick={() => setOpen(false)}>Browse Courses</Link>
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
