"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const presets = [25, 50, 100, 250, 500];

export default function DonateCard() {
  const [amount, setAmount] = useState<number>(50);
  const [custom, setCustom] = useState("");

  const effective = custom ? Number(custom) || 0 : amount;

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    "Donation pledge to ST.AN.DE"
  )}&body=${encodeURIComponent(
    `Hello ST.AN.DE,\n\nI would like to donate $${effective} to support your work.\n\nPlease send me secure payment instructions.\n\nThank you.`
  )}`;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-display text-xl font-bold text-brand-dark">
        Choose an amount
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Every gift helps provide support, education and resources.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setAmount(p);
              setCustom("");
            }}
            aria-pressed={!custom && amount === p}
            className={`rounded-lg border px-3 py-3 text-base font-semibold transition-colors ${
              !custom && amount === p
                ? "border-brand bg-brand text-white"
                : "border-slate-200 bg-white text-ink hover:border-brand hover:text-brand"
            }`}
          >
            ${p}
          </button>
        ))}
        <div className="col-span-3 sm:col-span-3">
          <label htmlFor="custom-amount" className="sr-only">
            Custom amount
          </label>
          <div className="flex items-center rounded-lg border border-slate-200 px-3 py-2 focus-within:border-brand">
            <span className="text-slate-500">$</span>
            <input
              id="custom-amount"
              type="number"
              min={1}
              inputMode="decimal"
              placeholder="Other amount"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              className="w-full border-0 bg-transparent px-2 py-1 text-base outline-none"
            />
          </div>
        </div>
      </div>

      <a
        href={mailto}
        className="mt-6 block rounded-lg bg-brand-accent px-6 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-amber-400"
      >
        Yes! I want to give the gift of help and hope
      </a>
      <p className="mt-3 text-center text-xs text-slate-400">
        You&apos;ll receive secure payment instructions by email. ST.AN.DE is a non-profit
        organization.
      </p>
    </div>
  );
}
