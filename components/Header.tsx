"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site, type NavItem } from "@/lib/site";

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const active =
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className={`px-3 py-2 text-sm font-semibold transition-colors hover:text-brand ${
          active ? "text-brand" : "text-ink"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link
        href={item.href}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors hover:text-brand ${
          active ? "text-brand" : "text-ink"
        }`}
        aria-haspopup="true"
      >
        {item.label}
        <svg
          className="h-3.5 w-3.5 transition-transform group-hover:rotate-180"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </Link>
      <div className="invisible absolute left-0 top-full z-20 w-64 -translate-y-1 rounded-md border border-slate-100 bg-white py-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className={`block px-4 py-2 text-sm transition-colors hover:bg-brand-light/40 hover:text-brand-dark ${
              pathname === child.href ? "text-brand" : "text-slate-700"
            }`}
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image
            src="/images/logo.png"
            alt={`${site.name} logo`}
            width={150}
            height={60}
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <DesktopItem key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-slate-100 bg-white lg:hidden"
          aria-label="Mobile"
        >
          <ul className="mx-auto max-w-content divide-y divide-slate-100 px-4 sm:px-6">
            {nav.map((item) => (
              <li key={item.href} className="py-1">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="block flex-1 py-2.5 text-base font-semibold text-ink"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="p-2 text-slate-500"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={expanded === item.href}
                      onClick={() =>
                        setExpanded((v) => (v === item.href ? null : item.href))
                      }
                    >
                      <svg
                        className={`h-5 w-5 transition-transform ${
                          expanded === item.href ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  )}
                </div>
                {item.children && expanded === item.href && (
                  <ul className="pb-2 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-2 text-sm text-slate-600"
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
