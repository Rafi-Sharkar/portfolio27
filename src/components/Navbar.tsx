"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Search,
  Moon,
  Sun,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SITE_PROFILE } from "@/data/portfolio";
import { CommandMenu } from "./CommandMenu";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className="fixed left-1/2 top-4 z-40 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2"
      >
        <div className="flex h-14 items-center gap-2 rounded-full border border-line bg-surface/85 px-3 shadow-[0_14px_40px_-14px_rgba(15,20,32,0.14)] backdrop-blur-md dark:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.55)]">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 rounded-full pl-1 pr-2 py-1 text-sm font-semibold tracking-wider text-ink transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft text-accent">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-bold tracking-[0.18em]">
              {SITE_PROFILE.brand}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Search / Command trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open command menu"
            className="ml-auto flex items-center gap-2 rounded-full border border-line bg-surface-2/70 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-2 hover:text-ink md:ml-2"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint sm:inline-block">
              Ctrl K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-2 hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Hire me CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-ink shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] sm:inline-flex"
          >
            Hire me
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-line bg-surface/95 p-3 shadow-xl backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink"
                >
                  Hire me
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  );
}
