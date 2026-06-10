import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Learn More",
  description:
    "Understand the facts about stress, anxiety, depression, autism and more. Education is the first step to ending the stigma.",
};

const topics = [
  { label: "Stress", href: "/learn-more/stress", desc: "The brain's response to demand — and how chronic stress affects health." },
  { label: "Anxiety", href: "/learn-more/anxiety", desc: "When worry and fear get in the way of daily life." },
  { label: "Depression", href: "/learn-more/depression", desc: "A serious but treatable medical condition." },
  { label: "Autism Awareness", href: "/learn-more/autism-awareness", desc: "Understanding, acceptance and support for autistic individuals." },
  { label: "Postpartum Depression", href: "/learn-more/postpartum-depression", desc: "A mood disorder that can affect women after childbirth." },
  { label: "Post Traumatic Stress Disorder", href: "/learn-more/post-traumatic-stress-disorder", desc: "When the fight-or-flight response is changed or damaged." },
];

export default function LearnMorePage() {
  return (
    <>
      <PageHeader
        eyebrow="Education is the first step"
        title="Learn More"
        intro="Understand the facts."
      />

      <section className="mx-auto max-w-content px-4 py-14 sm:px-6">
        <div className="prose-stande mx-auto max-w-3xl">
          <p>
            Events in our lives trigger emotional ups and downs from time to time but
            mental health conditions go beyond these emotional reactions.
          </p>
          <p>
            You may experience anxiety, stress or depression that is persistent,
            seemingly uncontrollable, and overwhelming. If it&apos;s an excessive,
            irrational dread of everyday situations, it can be disabling.
          </p>
          <p>
            When stress, anxiety or depression interferes with daily activities, you may
            have a mental health condition. They are not the result of personal weakness,
            lack of character or poor upbringing. With proper treatment, people can
            realize their full potential, cope with the stresses of life, work
            productively and make meaningful contributions to the world.
          </p>
          <p>
            Without mental health we cannot be fully healthy. But understanding mental
            health isn&apos;t only about being able to identify symptoms and having a name
            for these conditions.
          </p>
          <p>
            Stress, anxiety and depression are the 3 silent killers. Understanding the
            facts for these mental health conditions is the first step.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="font-display text-xl font-bold text-brand-dark group-hover:text-brand">
                {t.label}
              </h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">{t.desc}</p>
              <span className="mt-4 text-sm font-semibold text-brand">Read more →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
