import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact ST.AN.DE",
  description:
    "Reach out to ST.AN.DE — Stress Anxiety Depression Awareness Inc. We are here to help. Email info@takeastande.org or call 1-866-920-2860.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="#takeastande"
        title="Contact ST.AN.DE"
        intro="Do you have a question? Reach out to us — we are here to help."
      />

      <section className="mx-auto max-w-content px-4 py-14 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-5">
              <Image
                src="/images/jocelyne-logo.jpg"
                alt="ST.AN.DE — Stress Anxiety Depression Awareness"
                width={120}
                height={120}
                className="h-24 w-24 rounded-full object-cover shadow-sm ring-1 ring-slate-100"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-brand-dark">
                  Stress Anxiety Depression Awareness Inc.
                </h2>
                <p className="text-brand">#takeastande</p>
                <p className="text-sm text-slate-500">Autism Awareness</p>
              </div>
            </div>

            <dl className="mt-8 space-y-4 text-slate-700">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-brand" aria-hidden="true">
                  ✉️
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-brand hover:text-brand-dark"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-brand" aria-hidden="true">
                  ☎️
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}
                      className="text-brand hover:text-brand-dark"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-brand-dark">
              Send us a message
            </h2>
            <p className="mt-1 mb-5 text-sm text-slate-500">
              Fill out the form and we&apos;ll get back to you.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
