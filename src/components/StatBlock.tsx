export default function StatBlock({
  value,
  label,
  color = "primary",
}: {
  value: string;
  label: string;
  color?: "primary" | "secondary" | "tertiary";
}) {
  const glow =
    color === "secondary" ? "#7B61FF" : color === "tertiary" ? "#4ECDC4" : "#00D4FF";

  return (
    <div className="bg-grid relative flex flex-col justify-end overflow-hidden rounded-2xl border border-outline p-6" style={{ backgroundColor: "#0b1224", minHeight: 160 }}>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-3xl"
        style={{ background: glow }}
      />
      <p className="relative text-3xl font-semibold tracking-tight md:text-4xl">{value}</p>
      <p className="relative mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
