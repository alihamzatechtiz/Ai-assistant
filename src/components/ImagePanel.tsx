const palettes = {
  primary: ["#00D4FF", "#0A3F8A"],
  secondary: ["#7B61FF", "#2A1B6B"],
  tertiary: ["#4ECDC4", "#0F4C4C"],
} as const;

export default function ImagePanel({
  color = "primary",
  className = "",
}: {
  color?: keyof typeof palettes;
  className?: string;
}) {
  const [from, to] = palettes[color];

  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-3xl border border-outline ${className}`}
      style={{
        background: `radial-gradient(120% 120% at 20% 10%, ${from}33 0%, transparent 55%), linear-gradient(160deg, #0b1224 0%, #060910 100%)`,
      }}
    >
      <div
        className="bg-grid absolute inset-0 opacity-60"
      />
      <div
        className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full blur-3xl"
        style={{ background: from, opacity: 0.35 }}
      />
      <div
        className="absolute -left-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: to, opacity: 0.4 }}
      />
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <linearGradient id={`panel-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="46"
          fill="none"
          stroke={`url(#panel-${color})`}
          strokeWidth="1.5"
          opacity="0.8"
        />
        <circle cx="100" cy="100" r="30" fill={`url(#panel-${color})`} opacity="0.5" />
      </svg>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
