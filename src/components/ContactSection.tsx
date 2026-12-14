"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under $1k",
  "$1k - $5k",
  "$5k+",
] as const;

export function ContactSection() {
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
    }, 300);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium text-accent">
              POST /api/contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Tell me what you&apos;re building and where it hurts. I reply
              within one working day with questions or a rough plan.
            </p>

            <div className="mt-8 space-y-3 text-sm text-muted">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <span>{SITE_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{SITE_PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-ok" />
                <h3 className="mt-4 text-xl font-bold text-ink">
                  Message received
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Thanks for reaching out. I&apos;ll review your project notes
                  and get back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-line bg-surface-2 px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-line"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-medium text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-xs font-medium text-ink">
                    Budget (optional)
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((option) => {
                      const active = budget === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setBudget(option)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? "border-accent bg-accent text-accent-ink shadow-xs"
                              : "border-line bg-surface text-muted hover:border-line-2 hover:text-ink"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your stack, timeline, or problem..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Send message
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
