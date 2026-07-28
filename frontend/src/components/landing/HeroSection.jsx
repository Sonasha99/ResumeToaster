import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { DarkPanel } from "./DarkPanel";
import { HeroDashboardPreview } from "./HeroDashboardPreview";

export function HeroSection() {
  return (
    <section className="relative w-full">
      <DarkPanel
        className="w-full min-h-[760px] lg:min-h-[820px]"
        radius="rounded-b-[40px] sm:rounded-b-[56px]"
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center px-6 sm:px-10 lg:px-16 pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-24"
          style={{ maxWidth: 1280, marginLeft: "auto", marginRight: "auto" }}
        >
          {/* Copy */}
          <div className="text-white">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-tight"
            >
              Toast your resume
              <br />
              <span className="text-white/50">before recruiters</span>{" "}
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #DAF1DE 0%, #8EB69B 55%, #8EB69B 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                }}
              >
                roast it.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-white/65 text-base sm:text-lg lg:text-[19px] mt-6 max-w-[540px] leading-relaxed"
            >
              Stand out with an ATS-ready resume that recruiters actually want to read. Get an instant ATS score, uncover hidden issues, and receive AI-powered suggestions that improve your resume while keeping your voice intact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 mt-8"
            >
              <Link
                to="/register"
                className="group relative inline-flex items-center gap-2 h-12 px-5 rounded-full font-semibold text-[14px] text-white shadow-[0_10px_30px_-8px_rgba(142,182,155,0.5)] transition-all hover:shadow-[0_14px_36px_-8px_rgba(142,182,155,0.7)] active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(135deg, #8EB69B 0%, #235347 55%, #0B2B26 100%)",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 50%)",
                  }}
                />
                <span className="relative">Upload Resume</span>
                <ArrowRight size={15} className="relative group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 h-12 px-5 rounded-full font-medium text-[14px] text-white bg-white/8 border border-white/12 backdrop-blur-md hover:bg-white/12 transition-colors"
              >
                <Play size={13} fill="currentColor" />
                See How It Works
              </a>
            </motion.div>

          </div>

          {/* Visual */}
          <div className="relative">
            <HeroDashboardPreview />
          </div>
        </div>
      </DarkPanel>
    </section>
  );
}
