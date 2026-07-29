export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="bg-grid relative overflow-hidden border-b border-outline px-6 py-16 text-center">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[560px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
      <div className="relative">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-muted">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
