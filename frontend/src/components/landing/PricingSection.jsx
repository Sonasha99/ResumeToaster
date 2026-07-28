import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Zap, Sparkles } from "lucide-react";

const FEATURES = [
  "Unlimited Resume Uploads",
  "Instant ATS Score",
  "AI Resume Analysis",
  "AI Bullet Point Improvements",
  "Resume Preview",
  "Resume History",
  "ATS Compatibility Check",
  "Skills Analysis",
  "Resume Suggestions",
  "Modern Dashboard",
  "Responsive Design",
  "Future Updates Included",
];

const HIGHLIGHTS = [
  "No subscriptions",
  "No hidden charges",
  "Built for students & professionals",
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="px-4 sm:px-6 mt-24 sm:mt-32"
      style={{ maxWidth: 1240, marginLeft: "auto", marginRight: "auto" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/20 text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)] mb-6 w-fit">
            <Sparkles size={12} />
            Pricing
          </div>

          <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-tight text-[var(--ink)]">
            Simple, Transparent Pricing
          </h2>

          <p className="text-[var(--ink-muted)] text-base sm:text-lg mt-5 leading-relaxed max-w-lg">
            Everything you need to build an ATS-ready resume — completely free.
          </p>

          {/* Highlights */}
          <div className="mt-8 space-y-3.5 pt-6 border-t border-[var(--border)] max-w-md">
            {HIGHLIGHTS.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="text-[15px] font-medium text-[var(--ink)]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div
            className="relative rounded-[28px] border border-[var(--border)] shadow-card overflow-hidden"
            style={{
              background: "linear-gradient(160deg, var(--card) 0%, var(--surface) 100%)",
            }}
          >
            {/* Top accent gradient line */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background: "linear-gradient(90deg, #8EB69B 0%, #235347 50%, #8EB69B 100%)",
              }}
            />

            <div className="p-7 sm:p-9">
              {/* Plan Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Zap size={15} className="text-[var(--accent)]" />
                    <span className="font-display text-[12px] font-semibold uppercase tracking-widest text-[var(--ink-muted)]">
                      Free Forever
                    </span>
                  </div>
                  <div className="font-display text-[52px] sm:text-[60px] font-bold leading-none tracking-tight text-[var(--ink)] mt-2">
                    ₹0
                  </div>
                  <p className="text-[13px] text-[var(--ink-muted)] mt-1.5 font-medium">
                    No card. No trial. Just free.
                  </p>
                </div>

                <div className="shrink-0 mt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20 tracking-wide">
                    No Hidden Charges
                  </span>
                </div>
              </div>

              {/* Features List */}
              <div className="py-5 border-t border-b border-[var(--border)] mb-7">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FEATURES.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 bg-[var(--accent-soft)]">
                        <Check size={12} className="text-[var(--accent)] stroke-[2.5]" />
                      </div>
                      <span className="text-[13px] text-[var(--ink)] font-medium leading-tight">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Button CTA */}
              <Link
                to="/register"
                className="group relative w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-semibold text-[14px] text-white shadow-[0_8px_24px_-6px_rgba(142,182,155,0.5)] hover:shadow-[0_12px_30px_-6px_rgba(142,182,155,0.7)] active:scale-[0.98] transition-all"
                style={{
                  background: "linear-gradient(135deg, #8EB69B 0%, #235347 55%, #0B2B26 100%)",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 50%)",
                  }}
                />
                <span className="relative">Start Free</span>
                <ArrowRight size={15} className="relative group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* Bottom Text */}
              <p className="text-center text-[11px] text-[var(--ink-muted)] mt-4 font-medium">
                No credit card required · Always free
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
