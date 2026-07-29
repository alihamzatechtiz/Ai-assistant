export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="border-b border-white/10 px-6 py-16 text-center">
      <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-white/60">{subtitle}</p>
      )}
    </div>
  );
}
