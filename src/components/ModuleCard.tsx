const glowMap = {
  primary: "#00D4FF",
  secondary: "#7B61FF",
  tertiary: "#4ECDC4",
  danger: "#EF4444",
} as const;

export default function ModuleCard({
  label,
  icon,
  color = "primary",
}: {
  label: string;
  icon: React.ReactNode;
  color?: keyof typeof glowMap;
}) {
  const glow = glowMap[color];

  return (
    <div
      className="bg-grid group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-outline p-6 text-center transition hover:border-white/20"
      style={{ backgroundColor: "#0b1224" }}
    >
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-30 blur-3xl transition group-hover:opacity-50"
        style={{ background: glow }}
      />
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-full border"
        style={{ borderColor: `${glow}55`, boxShadow: `0 0 24px ${glow}40` }}
      >
        {icon}
      </div>
      <p className="relative text-sm font-medium text-foreground">{label}</p>
    </div>
  );
}
