import Link from "next/link";

type Crumb = { label: string; href: string };

export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="border-b border-slate-100 bg-gradient-to-br from-brand-light/50 via-white to-white">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 sm:py-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
              <li>
                <Link href="/" className="hover:text-brand">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <span aria-hidden="true">/</span>
                  <Link href={c.href} className="hover:text-brand">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</p>
        )}
      </div>
    </section>
  );
}
