"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Server,
  Layout,
  CreditCard,
  Database,
} from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const SERVICE_ICONS = {
  apis: Server,
  frontend: Layout,
  payments: CreditCard,
  devops: Database,
};

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const activeService =
    SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  const isNodeActive = (
    node: "client" | "edge" | "api" | "redis" | "workers" | "postgres"
  ) => activeService.activeNodes.includes(node);

  return (
    <section
      id="services"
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
              GET /services
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              How I build
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
              Pick a service to see where it sits in a typical system I ship.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-xs transition-colors hover:border-line-2 hover:bg-surface-2 sm:self-auto"
          >
            Work with me
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Service Cards */}
          <div className="space-y-3 lg:col-span-5">
            {SERVICES.map((service) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
                Server;
              const selected = service.id === selectedId;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.18 }}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    selected
                      ? "border-accent bg-accent-soft/45 shadow-sm"
                      : "border-line bg-surface hover:border-line-2"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        selected
                          ? "bg-accent text-accent-ink"
                          : "border border-line bg-surface-2 text-muted"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs text-accent">
                        {service.step} · {service.tag}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                        {service.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {service.pills.map((pill) => (
                          <span
                            key={pill}
                            className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Interactive System Architecture Map */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-sm lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-ok" />
                <span>system map · typical request flow</span>
              </div>
              <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
                {activeService.title}
              </span>
            </div>

            <div className="dot-grid relative my-6 flex flex-1 items-center justify-center rounded-2xl border border-line/70 bg-bg/60 p-6 sm:p-8">
              <div className="grid w-full max-w-xl grid-cols-1 items-center gap-4 sm:grid-cols-3">
                {/* Col 1: Client -> Edge */}
                <div className="flex flex-col gap-4">
                  <ArchNode
                    title="Client"
                    subtitle="web · mobile"
                    active={isNodeActive("client")}
                  />
                  <ArchNode
                    title="Edge"
                    subtitle="Nginx · CF"
                    active={isNodeActive("edge")}
                  />
                </div>

                {/* Col 2: Core API */}
                <div className="relative flex flex-col items-center justify-center">
                  <div className="hidden h-px w-full border-t border-dashed border-accent/40 sm:block" />
                  <motion.div
                    animate={{
                      scale: isNodeActive("api") ? [1, 1.03, 1] : 1,
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-full"
                  >
                    <ArchNode
                      title="API"
                      subtitle="NestJS Core"
                      active={isNodeActive("api")}
                      highlight
                    />
                  </motion.div>
                </div>

                {/* Col 3: Data & Async */}
                <div className="flex flex-col gap-3">
                  <ArchNode
                    title="Redis"
                    subtitle="cache · limits"
                    active={isNodeActive("redis")}
                  />
                  <ArchNode
                    title="Workers"
                    subtitle="BullMQ jobs"
                    active={isNodeActive("workers")}
                  />
                  <ArchNode
                    title="PostgreSQL"
                    subtitle="primary store"
                    active={isNodeActive("postgres")}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span>Active nodes: {activeService.activeNodes.join(" → ")}</span>
              <span className="text-ok">healthy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchNode({
  title,
  subtitle,
  active,
  highlight = false,
}: {
  title: string;
  subtitle: string;
  active: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 transition-all duration-300 ${
        active
          ? highlight
            ? "border-accent bg-accent-soft shadow-md"
            : "border-accent/60 bg-surface shadow-sm"
          : "border-line bg-surface/60 opacity-45"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-bold text-ink">{title}</span>
        {active && (
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        )}
      </div>
      <p className="mt-0.5 font-mono text-[11px] text-muted">{subtitle}</p>
    </div>
  );
}
