"use client";

import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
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
              GET /testimonials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              What clients say
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            Work together
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 shadow-xs transition-shadow hover:shadow-md sm:p-8"
            >
              <div>
                <Quote className="h-7 w-7 fill-accent text-accent" />
                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {item.author}
                  </p>
                  <p className="text-xs text-muted">
                    {item.role} · {item.company}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
