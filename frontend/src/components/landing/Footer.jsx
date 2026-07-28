import { Link } from "react-router-dom";
import ResumeToasterLogo from "@/components/layout/ResumeToasterLogo";

export function Footer() {
  return (
    <footer className="mt-24 sm:mt-32 pb-10">
      <div
        className="px-4 sm:px-6"
        style={{ maxWidth: 1240, marginLeft: "auto", marginRight: "auto" }}
      >
        {/* Divider */}
        <div className="border-t border-[var(--border)]" />

        <div className="flex flex-col items-center text-center pt-10 pb-2 gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-1.5 group">
            <ResumeToasterLogo size={22} />
            <span className="font-display text-[17px] font-bold tracking-tight text-[var(--ink)]">
              ResumeToaster
            </span>
          </Link>

          {/* Tagline */}
          <p className="text-[14px] text-[var(--ink-muted)] font-medium">
            Toast Your Resume. Land Your Dream Job.
          </p>

          {/* Powered by & Contact Us */}
          <div className="flex items-center justify-center gap-2 text-[12px] text-[var(--ink-muted)]/70 font-medium tracking-wide">
            <span>Powered by Sonasha</span>
            <span>·</span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contactsonasha@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink-muted)] hover:text-[var(--ink)] underline transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
