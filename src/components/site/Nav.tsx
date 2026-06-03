import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV = [
  { label: "What We Do", to: "/" },
  { label: "Our Portfolio", to: "/" },
  { label: "Impact", to: "/" },
  { label: "Perspectives", to: "/" },
  { label: "Build With Us", to: "/" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="inline-block w-2 h-2 bg-primary rounded-full" />
          <span className="text-display text-[15px] font-medium tracking-tight">
            Padding<span className="text-muted-foreground">.tech</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className="text-[13px] text-foreground/80 hover:text-foreground transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[13px] font-medium px-4 py-2 border border-border hover:border-primary hover:text-primary transition-colors rounded-sm"
        >
          Start a Conversation
          <span aria-hidden>→</span>
        </Link>
      </div>
    </header>
  );
}
