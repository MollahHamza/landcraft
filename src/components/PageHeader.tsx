export default function PageHeader({
  title,
  subtitle,
  highlight,
}: {
  title: string;
  subtitle?: string;
  highlight?: string;
}) {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="container-x py-14 text-center sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title} {highlight && <span className="text-brand-500">{highlight}</span>}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl text-ink-muted">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
