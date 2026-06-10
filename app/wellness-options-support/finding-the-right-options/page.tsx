import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Finding The Right Options",
  description:
    "Finding the right treatment — therapy types including CBT, exposure therapy, ACT, DBT, IPT, EMDR and PRTMS.",
};

export default function FindingOptionsPage() {
  return (
    <>
      <PageHeader
        title="Finding The Right Treatment"
        crumbs={[
          { label: "Wellness Options & Support", href: "/wellness-options-support" },
        ]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          Success of treatment varies. Some may respond to treatment after a few weeks or
          months, while others may need more than a year. Treatment can be complicated when
          individuals have more than one anxiety disorder, or suffer from depression,
          substance abuse, or other coexisting conditions. This is why treatment must be
          tailored specifically to the individual.
        </p>
        <p>
          Although treatment is individualized, several standard approaches have proved
          effective. Health care providers will use one or a combination of the following
          treatments: therapy, medication, and complementary or alternative treatment.
        </p>

        <h2>Is therapy the right treatment for you?</h2>
        <p>
          The following are some of the most effective and widely used therapy approaches.
          A qualified provider can help you decide which is the best fit for your needs.
        </p>

        <h3>Personalized Repetitive Transcranial Magnetic Stimulation (PRTMS)</h3>
        <p>
          An advanced, non-invasive brain-mapping technology that creates a customized
          treatment plan targeting specific regions of the brain associated with anxiety,
          depression, PTSD, and cognitive issues.
        </p>

        <h3>Cognitive-Behavioral Therapy (CBT)</h3>
        <p>
          A well-established, highly effective, and lasting treatment that focuses on
          identifying, understanding, and changing thinking and behavior patterns. Benefits
          are usually seen within 12 to 16 weeks, depending on the individual.
        </p>

        <h3>Exposure Therapy</h3>
        <p>
          A variation of CBT that gradually introduces feared situations to reduce
          sensitivity to anxiety over time. It is particularly effective for
          obsessive-compulsive disorder and phobias.
        </p>

        <h3>Acceptance and Commitment Therapy (ACT)</h3>
        <p>
          Combines mindfulness and acceptance strategies with behavioral change to help
          people manage unwanted thoughts and emotions and commit to actions aligned with
          their values.
        </p>

        <h3>Dialectical Behavioral Therapy (DBT)</h3>
        <p>
          Integrates cognitive-behavioral methods with Eastern meditation principles,
          addressing mindfulness, interpersonal effectiveness, distress tolerance, and
          emotion regulation.
        </p>

        <h3>Interpersonal Therapy (IPT)</h3>
        <p>
          A short-term supportive psychotherapy that addresses the interpersonal issues in
          depression, typically involving 12 to 16 weekly one-hour sessions.
        </p>

        <h3>Eye Movement Desensitization and Reprocessing (EMDR)</h3>
        <p>
          Uses eye movements to reduce the intensity of disturbing thoughts, with
          established effectiveness for PTSD, panic attacks, and phobias.
        </p>
      </article>
    </>
  );
}
