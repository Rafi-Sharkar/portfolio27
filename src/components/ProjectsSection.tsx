"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Code2, ExternalLink, Lock } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface StackingProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackingProjectCard({
  project,
  index,
  total,
  progress,
}: StackingProjectCardProps) {
  const targetScale = 1 - (total - index - 1) * 0.035;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{ top: `${88 + index * 24}px` }}
    >
      <motion.article
        style={{ scale }}
        className="origin-top overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-[0_24px_60px_-24px_rgba(15,20,32,0.12)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Browser Mockup Preview */}
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 lg:col-span-6">
            <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <div className="ml-3 flex flex-1 items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted">
                <Lock className="h-3 w-3 text-ok" />
                {project.url}
              </div>
            </div>

            <div
              className={`relative flex min-h-[260px] flex-col justify-between bg-gradient-to-br ${project.accentFrom} ${project.accentTo} p-6 text-white sm:min-h-[300px]`}
            >
              <div className="dot-grid pointer-events-none absolute inset-0 opacity-20" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider backdrop-blur-sm">
                  {project.previewBadge}
                </span>
                <span className="font-mono text-xs text-white/80">
                  {project.period}
                </span>
              </div>

              <div className="relative z-10 my-6">
                <h4 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.previewHeadline}
                </h4>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-2 rounded-xl bg-black/20 p-3 backdrop-blur-md">
                {project.previewMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[10px] uppercase text-white/70">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-muted">
                {project.index} · {project.period}
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>

              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-xs text-faint sm:col-span-3">
                    Role
                  </dt>
                  <dd className="font-medium text-ink sm:col-span-9">
                    {project.role}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-xs text-faint sm:col-span-3">
                    Highlights
                  </dt>
                  <dd className="space-y-1.5 text-muted sm:col-span-9">
                    {project.highlights.map((h) => (
                      <p key={h} className="leading-relaxed">
                        {h}
                      </p>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.liveHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-surface transition-opacity hover:opacity-90"
              >
                Live preview
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
              >
                <Code2 className="h-3.5 w-3.5" />
                Source
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-line py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium text-accent">
              GET /projects?selected=true
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Selected work
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
              My latest production systems. Scroll and the cards stack smoothly.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            Request case study
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div ref={containerRef} className="mt-12 space-y-10 pb-6">
          {PROJECTS.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={PROJECTS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
