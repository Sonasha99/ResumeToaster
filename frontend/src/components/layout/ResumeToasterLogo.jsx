export default function ResumeToasterLogo({ size = 32, className = "" }) {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="90 40 320 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Outer Minimalist Capsule Frame */}
        <rect
          x="120"
          y="70"
          width="260"
          height="360"
          rx="95"
          stroke="#000000"
          strokeWidth="38"
          fill="none"
        />

        {/* Top Horizontal Pill Slot */}
        <rect
          x="220"
          y="150"
          width="115"
          height="32"
          rx="16"
          fill="#000000"
        />

        {/* Second Horizontal Pill Slot */}
        <rect
          x="250"
          y="210"
          width="85"
          height="32"
          rx="16"
          fill="#000000"
        />
      </svg>
    </div>
  );
}
