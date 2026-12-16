import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV = [
  { label: "About", to: "/", hash: "about" },
  { label: "Services", to: "/what-we-do" },
  { label: "Portfolio", to: "/", hash: "work" },
  { label: "Impact", to: "/", hash: "impact" },
  { label: "Perspectives", to: "/", hash: "perspectives" },
  { label: "Build With Us", to: "/", hash: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();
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

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              {...(n.hash ? { hash: n.hash } : {})}
              onClick={() => setMobileOpen(false)}
              className="text-[13px] text-foreground/80 hover:text-foreground transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center w-9 h-9 border border-border hover:border-primary hover:text-primary transition-colors rounded-sm"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex lg:hidden items-center justify-center w-9 h-9 border border-border hover:border-primary hover:text-primary transition-colors rounded-sm"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          <Link
            to="/"
            hash="contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 text-[13px] font-medium px-4 py-2 border border-border hover:border-primary hover:text-primary transition-colors rounded-sm"
          >
            Start a Conversation
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background/95 px-6 py-3 shadow-lg backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-[1400px] flex-col">
            {NAV.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                {...(n.hash ? { hash: n.hash } : {})}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border py-3 text-sm text-foreground/85 transition-colors last:border-b-0 hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
