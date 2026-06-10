import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ST.AN.DE is a non-profit raising awareness of mental illness and autism. See the person, not the illness.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="#takeastande"
        title="About Us"
        intro="See the person, not the illness."
      />

      <section className="mx-auto max-w-content px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="prose-stande lg:col-span-2">
            <p>
              Stress Anxiety Depression Awareness is a non-profit organization focused on
              raising awareness to mental illness/autism and providing resources and
              support to those affected. Our goal is to end the stigma and discrimination
              surrounding mental illness.
            </p>
            <p>
              At ST.AN.DE our mission is to educate anxiety and depression sufferers,
              mental health/autism and educational professionals, physicians, family and
              the general public about the diagnosis and treatment of mental health
              illnesses and autism. We seek to partner with like-minded organizations to
              make a significant impact on those who suffer, their families and the
              professionals who provide treatment.
            </p>
            <p>
              ST.AN.DE relies on gifts and contributions to support our important work.
            </p>
          </div>

          <aside className="self-start overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-100">
            <Image
              src="/images/banner2.jpg"
              alt="A supportive community"
              width={600}
              height={500}
              className="h-full w-full object-cover"
            />
          </aside>
        </div>

        <h2 className="mt-16 font-display text-2xl font-bold text-brand-dark">
          What does ST.AN.DE do?
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "We educate.",
              body: "Our goal is to end the stigma of stress, anxiety, depression, and autism through education. Our education programs ensure hundreds of thousands of families, individuals and educators get the support and information they need.",
            },
            {
              title: "We listen.",
              body: "At ST.AN.DE. we encourage everyone to reach out to us so that we can provide you information and support. We want to be a much-needed lifeline for many.",
            },
            {
              title: "We lead.",
              body: "We host public awareness events and activities, including Mental Illness Awareness Week, Walkathons as well as offer treatment and support to successfully combat stigma and encourage understanding.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-slate-100 bg-slate-50 p-6"
            >
              <h3 className="font-display text-xl font-bold text-brand">{c.title}</h3>
              <p className="mt-3 text-slate-600">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-xl bg-brand-dark px-8 py-10 text-center text-white">
          <p className="font-display text-2xl font-bold">
            Help us end the stigma of mental health conditions.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/donate"
              className="rounded-md bg-brand-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-amber-400"
            >
              Donate
            </Link>
            <Link
              href="/contact-us"
              className="rounded-md border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
            >
              Contact ST.AN.DE
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
