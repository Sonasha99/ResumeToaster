/**
 * Small, elegant "Powered by Sonasha" tag shown at the bottom of major pages.
 * Keep it subtle — it should never compete with page content.
 */
export function PoweredBySonasha({ className = "" }) {
  return (
    <p
      className={`text-[11px] text-[var(--ink-muted)]/60 font-medium tracking-wide text-center select-none mt-6 ${className}`}
    >
      Powered by Sonasha
    </p>
  );
}
