import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Autism Awareness",
  description:
    "Understanding Autism Spectrum Disorder — causes, signs and characteristics, diagnosis, supports and services, and why autism awareness matters.",
};

export default function AutismAwarenessPage() {
  return (
    <>
      <PageHeader
        title="Autism Awareness"
        intro="See the person, not the diagnosis. Understanding, acceptance and support help autistic individuals learn, connect, work and thrive."
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="float-right ml-6 mb-4 hidden w-48 overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-100 sm:block">
          <Image
            src="/images/zoe1.jpeg"
            alt="A young person smiling"
            width={300}
            height={300}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="prose-stande">
          <h2>What is Autism Spectrum Disorder?</h2>
          <p>
            Autism Spectrum Disorder (ASD) is a neurodevelopmental difference that can
            include differences in social communication and interaction, along with
            restricted or repetitive behaviors, interests, or activities.
          </p>
          <p>
            Support needs vary by individual. Some autistic people require substantial
            daily assistance, while others live independently. These levels of support
            guide services and accommodations — they do not reflect a person&apos;s value
            or capability. Autism frequently co-occurs with ADHD, anxiety, depression,
            learning differences, sensory processing differences, sleep challenges and
            seizure disorders, though not for everyone.
          </p>

          <h2>Causes</h2>
          <p>
            Research indicates that autism stems from a combination of genetic and
            environmental influences. Autism is not caused by parenting style, and it is
            not the result of something a person did &ldquo;wrong.&rdquo; The autistic
            brain develops and processes information differently. Genetic factors play a
            major role, with multiple genes likely contributing, and environmental
            influences during pregnancy and early childhood may also play a role.
          </p>

          <blockquote>
            &ldquo;I always felt different. I could understand people, but I didn&apos;t
            always know what to say.&rdquo;
          </blockquote>

          <h2>Signs &amp; Characteristics</h2>
          <p>
            Autistic individuals experience traits differently in intensity and frequency.
            Social communication differences may involve conversational back-and-forth,
            reading nonverbal cues, or navigating unspoken social expectations. Repetitive
            movements (&ldquo;stimming&rdquo;), intense focused interests, routine
            preferences, and difficulty with unexpected changes characterize behavioral
            patterns for some.
          </p>
          <p>
            Many experience sensory processing differences affecting sound, light,
            texture, smell, or touch sensitivity. Executive function challenges may include
            transitions, planning, organization, and task completion — especially during
            stress or overstimulating conditions. Girls and women in particular may mask
            autistic traits through behavioral copying, forced eye contact, and rehearsed
            conversations, which can delay diagnosis and increase stress and burnout.
          </p>

          <h2>Who Is Affected?</h2>
          <p>
            Autism appears across all racial, ethnic, and socioeconomic groups. It is
            commonly identified in childhood, though many people receive a diagnosis later
            in life — particularly those with less obvious presentations or masking
            behaviors. Growing awareness and improved screening continue to increase
            recognition and support availability.
          </p>

          <h2>Diagnosis</h2>
          <blockquote>
            &ldquo;My child&apos;s teacher noticed they were struggling with transitions
            and sensory overload.&rdquo;
          </blockquote>
          <p>
            Qualified professionals — including developmental pediatricians, psychologists,
            psychiatrists, neurologists, and multidisciplinary teams — conduct
            evaluations. Assessments typically include developmental history, caregiver
            interviews, behavioral observation, standardized tools, and screening for
            co-occurring conditions. There is no single blood test or brain scan that
            diagnoses autism. Diagnosis is based on patterns of development and behavior.
          </p>

          <h2>Supports and Services</h2>
          <ul>
            <li>
              <strong>Educational supports:</strong> IEPs, 504 plans, classroom
              accommodations, sensory breaks, extended time, and transition assistance.
            </li>
            <li>
              <strong>Therapeutic options:</strong> speech-language therapy, occupational
              therapy, sensory regulation support, daily living skills, and communication
              strategies.
            </li>
            <li>
              <strong>Mental health services:</strong> support for anxiety, depression,
              trauma, stress, and burnout through therapy and emotional regulation
              techniques.
            </li>
            <li>
              <strong>Medical coordination:</strong> management of sleep, gastrointestinal,
              seizure, and co-occurring conditions with primary and specialty care.
            </li>
            <li>
              <strong>Community resources:</strong> support groups, caregiver education,
              vocational assistance, and workplace accommodations.
            </li>
          </ul>

          <div className="my-8 grid grid-cols-2 gap-4">
            <Image
              src="/images/zoe2.jpeg"
              alt="A young person outdoors"
              width={400}
              height={300}
              className="h-44 w-full rounded-xl object-cover shadow-sm ring-1 ring-slate-100"
            />
            <Image
              src="/images/autism-zoe.png"
              alt="Autism awareness"
              width={400}
              height={300}
              className="h-44 w-full rounded-xl object-cover shadow-sm ring-1 ring-slate-100"
            />
          </div>

          <h2>Living With Autism</h2>
          <p>
            Children may show differences in play, communication, routines, sensory
            sensitivity, and transitions. Early supportive services help build skills and
            confidence. Adolescence increases social demands and pressure; autistic teens
            risk anxiety, burnout, and isolation, particularly when masking, and benefit
            from self-advocacy support, routine management, and mental health services.
          </p>
          <p>
            Many autistic adults live independently, build careers, and raise families;
            others need ongoing daily assistance. A late-life diagnosis can provide
            validation. Adults benefit from workplace accommodations, therapy, community
            engagement, and sensory and executive-function strategies.
          </p>

          <h2>Autism Awareness Matters</h2>
          <p>
            Awareness extends beyond identification to include acceptance, accessibility,
            and practical support. Inclusive environments and appropriate accommodations
            enable autistic individuals to learn, connect, work, and succeed authentically.
          </p>
        </div>
      </article>
    </>
  );
}
