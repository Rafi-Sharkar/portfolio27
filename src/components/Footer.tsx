"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail, Terminal } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-line bg-bg-2 pb-10 pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft text-accent">
                  <Terminal className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-bold tracking-[0.18em]">
                  {SITE_PROFILE.brand}
                </span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                {SITE_PROFILE.name} — {SITE_PROFILE.role}. Building resilient
                APIs, payment systems, and modern web applications.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a href="#projects" className="hover:text-ink">
                    Selected work
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-ink">
                    How I build
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-ink">
                    About &amp; Stack
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-ink">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Connect
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-2 hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
                <a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-2 hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-2 hover:text-ink"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row">
            <p>
              © {year} {SITE_PROFILE.name}. Built with
              Next.js, Tailwind CSS &amp; Framer Motion.
            </p>
            <p className="font-mono">{SITE_PROFILE.location}</p>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Scroll to top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-lg transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
