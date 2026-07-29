export default function GlowRing({ size = 340 }: { size?: number }) {
  return (
    <div
      className="relative mx-auto flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-full bg-primary/20 blur-[80px]" />
      <div className="absolute inset-6 rounded-full bg-secondary/20 blur-[60px]" />

      <svg
        viewBox="0 0 200 200"
        className="animate-ring-spin absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ringGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="50%" stopColor="#7B61FF" />
            <stop offset="100%" stopColor="#4ECDC4" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="url(#ringGradA)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="380 120"
          opacity="0.9"
        />
      </svg>

      <svg
        viewBox="0 0 200 200"
        className="animate-ring-spin-reverse absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ringGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="68"
          fill="none"
          stroke="url(#ringGradB)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="260 160"
          opacity="0.6"
        />
      </svg>

      <div className="animate-pulse-soft relative h-3 w-3 rounded-full bg-primary shadow-[0_0_24px_8px_rgba(0,212,255,0.6)]" />
    </div>
  );
}
