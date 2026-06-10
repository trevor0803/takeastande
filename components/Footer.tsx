import Link from "next/link";
import { footerLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-ink text-slate-300">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold text-white">{site.brand}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              {site.longName} — raising awareness of mental illness and autism, and
              providing resources and support to those affected.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/donate"
                  className="inline-block rounded-md bg-brand-accent px-4 py-2 font-semibold text-ink transition-colors hover:bg-amber-400"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          Copyright © ST.AN.DE. – Stress Anxiety Depression Awareness INC. | All Rights
          Reserved
        </div>
      </div>
    </footer>
  );
}
