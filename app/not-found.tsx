import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-content flex-col items-center px-4 py-28 text-center sm:px-6">
      <p className="font-display text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-brand-dark">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        Sorry, we couldn&apos;t find the page you were looking for. Let&apos;s get you back
        on track.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Return Home
      </Link>
    </section>
  );
}
