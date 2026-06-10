import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Wellness Options & Support",
  description:
    "If you or someone you know is struggling, you are not alone. Explore treatment options, steps to recovery, and living with a mental health condition.",
};

const sections = [
  {
    label: "Finding The Right Options",
    href: "/wellness-options-support/finding-the-right-options",
    desc: "Explore therapy types and treatment approaches that have proved effective.",
  },
  {
    label: "Steps To Recovery",
    href: "/wellness-options-support/steps-to-recovery",
    desc: "Recovery is possible. Understand the dimensions of recovery and how to build a plan.",
  },
  {
    label: "Living With A Mental Health Condition",
    href: "/wellness-options-support/living-with-a-mental-health-condition",
    desc: "Guidance on disclosing to others, at work, and in personal relationships.",
  },
];

export default function WellnessPage() {
  return (
    <>
      <PageHeader
        title="Wellness Options & Support"
        intro="You are not alone. There are many supports, services and treatment options that may help."
      />

      <section className="mx-auto max-w-content px-4 py-14 sm:px-6">
        <div className="prose-stande mx-auto max-w-3xl">
          <p>
            If you or someone you know is struggling, it&apos;s important to remember that
            you are not alone. There are many supports, services and treatment options
            that may help. A change in behavior or mood may be the early warning sign of a
            mental health condition and should never be ignored. There are many different
            types of mental illness, and it isn&apos;t easy to simplify the range of
            challenges people face.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="font-display text-xl font-bold text-brand-dark group-hover:text-brand">
                {s.label}
              </h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">{s.desc}</p>
              <span className="mt-4 text-sm font-semibold text-brand">Read more →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
