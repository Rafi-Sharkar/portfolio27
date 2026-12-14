"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Copy, Globe } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

const CONTRIBUTION_GRID: number[][] = [
  [1, 2, 3, 2, 4, 3, 2, 1, 3, 4, 2, 3, 4, 4, 2, 3, 4, 2, 3, 4, 3, 4],
  [2, 3, 1, 4, 2, 3, 4, 2, 1, 3, 4, 2, 3, 2, 4, 3, 2, 4, 3, 2, 4, 3],
  [3, 4, 2, 3, 4, 1, 2, 4, 3, 2, 3, 4, 2, 3, 4, 2, 3, 4, 1, 3, 4, 4],
  [4, 3, 4, 2, 3, 4, 3, 2, 4, 3, 1, 3, 4, 4, 2, 3, 4, 3, 4, 2, 3, 4],
  [2, 4, 3, 4, 2, 3, 4, 3, 2, 4, 3, 2, 3, 4, 3, 4, 2, 3, 4, 3, 2, 3],
];

const HEATMAP_COLORS = [
  "bg-surface-2",
  "bg-accent/25",
  "bg-accent/50",
  "bg-accent/75",
  "bg-accent",
];

const ORBIT_POSITIONS = [
  { top: "8%", left: "14%" },
  { top: "10%", right: "12%" },
  { top: "28%", left: "6%" },
  { top: "28%", right: "6%" },
  { bottom: "16%", left: "10%" },
  { bottom: "8%", left: "42%" },
  { bottom: "14%", right: "10%" },
];

export function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [timeString, setTimeString] = useState("16:00");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % SITE_PROFILE.rotatingPhrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Dhaka",
        }).format(now);
        setTimeString(formatted);
      } catch {
        setTimeString("16:00");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm i @nukta/tokens");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden pt-28 md:pt-36">
      {/* Background Mesh & Dot Grid */}
      <div className="hero-mesh pointer-events-none absolute inset-0 -z-20" />
      <div className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Status & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 font-mono text-xs font-medium text-signal">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            {SITE_PROFILE.availability}
          </span>
          <span className="font-mono text-xs text-muted">
            {SITE_PROFILE.name} — {SITE_PROFILE.role}
          </span>
        </motion.div>

        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[6.25rem]"
        >
          Backend engineer crafting{" "}
          <span className="bg-gradient-to-r from-accent to-teal bg-clip-text text-transparent">
            reliable
          </span>{" "}
          systems.
        </motion.h1>

        {/* Rotating Tagline & CTAs */}
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="max-w-xl"
          >
            <div className="flex flex-wrap items-center gap-1.5 text-lg font-medium text-ink sm:text-xl">
              <span>I build</span>
              <span className="relative inline-flex h-7 items-center overflow-hidden text-accent">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={phraseIndex}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                    className="inline-block font-semibold"
                  >
                    {SITE_PROFILE.rotatingPhrases[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              NestJS services, payment flows and deployment pipelines for startups
              and agencies, from Dhaka to anywhere.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-line-2 hover:bg-surface-2"
            >
              Start a project
            </a>
          </motion.div>
        </div>

        {/* Bento Grid (About & Skills) */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-12 grid grid-cols-1 gap-4 scroll-mt-24 md:grid-cols-12"
        >
          {/* Card 1: Terminal JSON */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface shadow-sm md:col-span-6">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs text-muted">
                rafi@dhaka: ~
              </span>
            </div>

            <div className="p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
              <p className="text-muted">
                <span className="text-ok">➜ ~</span> {SITE_PROFILE.terminalCommand}
              </p>
              <pre className="mt-3 overflow-x-auto text-ink">
                <code>
                  {"{\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;name&quot;</span>:{" "}
                  <span className="text-(--str)">
                    &quot;{SITE_PROFILE.terminalJson.name}&quot;
                  </span>
                  {",\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;role&quot;</span>:{" "}
                  <span className="text-(--str)">
                    &quot;{SITE_PROFILE.terminalJson.role}&quot;
                  </span>
                  {",\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;location&quot;</span>:{" "}
                  <span className="text-(--str)">
                    &quot;{SITE_PROFILE.terminalJson.location}&quot;
                  </span>
                  {",\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;stack&quot;</span>: [
                  {SITE_PROFILE.terminalJson.stack.map((s, idx) => (
                    <span key={s}>
                      <span className="text-(--str)">&quot;{s}&quot;</span>
                      {idx < SITE_PROFILE.terminalJson.stack.length - 1
                        ? ", "
                        : ""}
                    </span>
                  ))}
                  ],
                  {"\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;focus&quot;</span>: [
                  {SITE_PROFILE.terminalJson.focus.map((f, idx) => (
                    <span key={f}>
                      <span className="text-(--str)">&quot;{f}&quot;</span>
                      {idx < SITE_PROFILE.terminalJson.focus.length - 1
                        ? ", "
                        : ""}
                    </span>
                  ))}
                  ],
                  {"\n"}
                  {"  "}
                  <span className="text-(--key)">&quot;available&quot;</span>:{" "}
                  <span className="text-accent">true</span>
                  {"\n}"}
                </code>
              </pre>
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface-2/50 px-4 py-2 font-mono text-[11px] text-muted">
              <span>
                <strong className="text-ok">200 OK</strong> · application/json
              </span>
              <span>38 ms</span>
            </div>
          </div>

          {/* Middle Column: Local Time + Daily Stack */}
          <div className="flex flex-col gap-4 md:col-span-3">
            {/* Card 2: Local Time */}
            <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-4 shadow-sm">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
                  LOCAL TIME
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-ink">
                  {timeString}
                </p>
                <p className="mt-0.5 text-xs text-muted">Dhaka · GMT+6</p>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-2 text-accent"
              >
                <Globe className="h-6 w-6 stroke-[1.5]" />
              </motion.div>
            </div>

            {/* Card 3: Daily Stack Orbital */}
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-sm min-h-[210px]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
                DAILY STACK
              </p>

              <div className="relative my-2 flex flex-1 items-center justify-center">
                {/* Dashed orbital rings */}
                <div className="h-36 w-36 rounded-full border border-dashed border-line-2" />
                <div className="absolute h-24 w-24 rounded-full border border-dashed border-line" />

                {/* Center TS node */}
                <div className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-accent-ink shadow-md">
                  TS
                </div>

                {/* Stack Pills */}
                {SITE_PROFILE.dailyStack.map((tech, idx) => {
                  const pos = ORBIT_POSITIONS[idx % ORBIT_POSITIONS.length];
                  return (
                    <motion.span
                      key={tech}
                      style={pos}
                      whileHover={{ scale: 1.08 }}
                      className="absolute rounded-full border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] font-medium text-ink shadow-xs"
                    >
                      {tech}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: By The Numbers */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm md:col-span-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
              BY THE NUMBERS
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {SITE_PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Open Source + Currently + GitHub Activity */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm md:col-span-3">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
                OPEN SOURCE
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-ink">
                16{" "}
                <span className="text-sm font-normal text-muted">
                  npm packages
                </span>
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-2/80 px-3 py-2 font-mono text-xs text-ink">
              <span className="truncate">$ npm i @nukta/tokens</span>
              <button
                type="button"
                onClick={handleCopyInstall}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-ok" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm md:col-span-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
              CURRENTLY
            </p>
            <div className="mt-3 space-y-3">
              {SITE_PROFILE.currently.map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-xs font-semibold text-accent">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm md:col-span-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
                GITHUB ACTIVITY
              </p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-faint">
                LAST 6 MONTHS
              </span>
            </div>

            <div className="mt-4 grid gap-1.5">
              {CONTRIBUTION_GRID.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-22 gap-1.5">
                  {row.map((level, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`aspect-square rounded-[3px] transition-transform hover:scale-125 ${HEATMAP_COLORS[level]}`}
                      title={`Contribution level ${level}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Outlined Marquee Strip */}
      <div className="mt-14 overflow-hidden border-y border-line/60 py-4 select-none">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...SITE_PROFILE.marqueeItems, ...SITE_PROFILE.marqueeItems].map(
            (word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="text-stroke-marquee flex items-center gap-8 text-3xl font-bold tracking-tight sm:text-5xl"
              >
                {word}
                <span className="h-2 w-2 rounded-full bg-accent/40" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
