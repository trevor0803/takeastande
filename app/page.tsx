import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-dark text-white">
        <div className="mx-auto grid max-w-content items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold tracking-wide">
              #takeastande
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
              Take a st.an.de to help us end the stigma of mental health conditions.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-light">
              Stress, Anxiety &amp; Depression Awareness is a non-profit focused on
              raising awareness of mental illness and autism — and providing resources
              and support for those affected.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/donate"
                className="rounded-md bg-brand-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-amber-400"
              >
                Donate
              </Link>
              <Link
                href="/learn-more"
                className="rounded-md border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/20">
              <Image
                src="/images/banner2.jpg"
                alt="People supporting one another"
                width={800}
                height={600}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Awareness banners */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-content gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
          <div className="flex flex-col items-start justify-center rounded-xl border border-slate-100 bg-slate-50 p-8">
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-brand-dark">
              Bullying Kills
            </h2>
            <p className="mt-3 text-slate-600">
              Words and actions have power. Standing up against bullying protects the
              mental health and lives of those around us.
            </p>
          </div>
          <div className="flex flex-col items-start justify-center rounded-xl border border-slate-100 bg-slate-50 p-8">
            <div className="mb-4 flex items-center gap-4">
              <Image
                src="/images/autism-icon.png"
                alt="Autism awareness ribbon"
                width={64}
                height={64}
                className="h-14 w-14 object-contain"
              />
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-brand-dark">
                Autism Spectrum Disorder Awareness
              </h2>
            </div>
            <p className="text-slate-600">
              Understanding, acceptance and support help autistic individuals learn,
              connect, work and thrive.
            </p>
            <Link
              href="/learn-more/autism-awareness"
              className="mt-4 font-semibold text-brand hover:text-brand-dark"
            >
              Learn about autism awareness →
            </Link>
          </div>
        </div>
      </section>

      {/* Three action cards */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-content gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
          {[
            {
              img: "/images/image1.jpg",
              title: "Support",
              body: "Support st.an.de to help those that are affected by mental illness/Autism.",
              cta: { label: "Donate", href: "/donate" },
            },
            {
              img: "/images/image2.jpg",
              title: "Help",
              body: "Help st.an.de raise awareness and help us fight the stigma!",
              cta: { label: "Learn More", href: "/learn-more" },
            },
            {
              img: "/images/image3.jpg",
              title: "Reach Out",
              body: "Do you have a question? Reach out to us, we are here to help!",
              cta: { label: "Contact ST.AN.DE", href: "/contact-us" },
            },
          ].map((card) => (
            <div
              key={card.title}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100"
            >
              <Image
                src={card.img}
                alt=""
                width={500}
                height={320}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-brand-dark">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-slate-600">{card.body}</p>
                <Link
                  href={card.cta.href}
                  className="mt-5 inline-block self-start rounded-md bg-brand px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  {card.cta.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-brand-dark text-white">
        <div className="mx-auto max-w-content px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl">
            Our Mission
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-brand-light">
            Stress, Anxiety, Depression Awareness is a non-profit organization focused on
            raising awareness to mental illness/autism and providing resources and support
            for those affected.
          </p>
          <Link
            href="/about-us"
            className="mt-8 inline-block rounded-md border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
          >
            About ST.AN.DE
          </Link>
        </div>
      </section>
    </>
  );
}
