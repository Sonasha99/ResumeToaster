import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-tight tabular",
  {
    variants: {
      tone: {
        neutral: "bg-[var(--surface-2)] text-[var(--ink-muted)] border border-[var(--border)]",
        accent: "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/10",
        success: "bg-[var(--accent-soft)] text-[var(--success)] border border-[var(--success)]/10",
        warning: "bg-[rgba(212,168,106,0.12)] text-[var(--warning)] border border-[var(--warning)]/15",
        danger: "bg-[rgba(212,132,124,0.12)] text-[var(--danger)] border border-[var(--danger)]/15",
        ink: "bg-[var(--ink)] text-[var(--bg)] border border-[var(--ink)]/10",
      },
    },
    defaultVariants: { tone: "neutral" },
  }
);

export function Badge({ className, tone, ...props }) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
