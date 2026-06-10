import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Postpartum Depression",
  description:
    "Understanding postpartum depression — causes, symptoms, how it differs from the baby blues, risk factors, treatment, and how family and friends can help.",
};

export default function PostpartumDepressionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding the illness"
        title="Postpartum Depression"
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          With postpartum depression, feelings of sadness and anxiety can be extreme and
          might interfere with a woman&apos;s ability to care for herself or her family.
        </p>

        <h2>What is postpartum depression?</h2>
        <p>
          Postpartum depression is a mood disorder that can affect women after childbirth.
          Mothers with postpartum depression experience feelings of extreme sadness,
          anxiety, and exhaustion that may make it difficult for them to complete daily
          care activities for themselves or for others.
        </p>

        <h2>What causes postpartum depression?</h2>
        <p>
          Postpartum depression does not have a single cause, but likely results from a
          combination of physical and emotional factors. After childbirth, the levels of
          hormones (estrogen and progesterone) in a woman&apos;s body quickly drop. This
          change, combined with sleep deprivation and the demands of caring for a newborn,
          can contribute to symptoms.
        </p>

        <h2>What are the symptoms of postpartum depression?</h2>
        <ul>
          <li>Feeling sad, hopeless, empty, or overwhelmed</li>
          <li>Crying more often than usual or for no apparent reason</li>
          <li>Worrying or feeling overly anxious</li>
          <li>Feeling moody, irritable, or restless</li>
          <li>Oversleeping, or being unable to sleep even when the baby is asleep</li>
          <li>Having trouble concentrating, remembering details, and making decisions</li>
          <li>Experiencing anger or rage</li>
          <li>Losing interest in activities that are usually enjoyable</li>
          <li>Suffering from physical aches and pains, including frequent headaches</li>
          <li>Eating too little or too much</li>
          <li>Withdrawing from or avoiding friends and family</li>
          <li>Having trouble bonding or forming an emotional attachment with the baby</li>
          <li>Persistently doubting her ability to care for the baby</li>
          <li>Thinking about harming herself or the baby</li>
        </ul>

        <h2>How can a woman tell if she has postpartum depression?</h2>
        <p>
          Only a health care provider can diagnose a woman with postpartum depression.
          Because symptoms can vary and some overlap with the normal demands of new
          parenthood, it is important to talk with a provider about any symptoms that last
          longer than two weeks.
        </p>

        <h2>How is postpartum depression different from the &ldquo;baby blues&rdquo;?</h2>
        <p>
          The &ldquo;baby blues&rdquo; is a term used to describe mild mood changes and
          feelings of worry, unhappiness, and exhaustion that many women experience in the
          first one to two weeks after having a baby. Baby blues affect up to 80 percent of
          mothers, are relatively mild, and usually go away on their own. Postpartum
          depression occurs in nearly 15 percent of births, lasts longer, and the symptoms
          are more severe — it requires treatment.
        </p>

        <h2>Are some women more likely to experience postpartum depression?</h2>
        <ul>
          <li>Previously experiencing depression symptoms during or after a pregnancy</li>
          <li>A personal history of depression or bipolar disorder</li>
          <li>A family history of mental illness</li>
          <li>Stressful life events during pregnancy or shortly after giving birth, such as job loss, the death of a loved one, domestic violence, or personal illness</li>
          <li>Medical complications during childbirth</li>
          <li>Mixed feelings about the pregnancy</li>
          <li>A lack of strong emotional support</li>
          <li>Alcohol or other drug abuse problems</li>
        </ul>

        <h2>How is postpartum depression treated?</h2>
        <p>
          There are effective treatments. A health care provider can help a woman choose
          the best option for her situation.
        </p>
        <p>
          <strong>Counseling / Talk Therapy</strong> — this involves talking one-on-one
          with a mental health professional. Two types that are especially effective are
          cognitive behavioral therapy (CBT) and interpersonal therapy (IPT).
        </p>
        <p>
          <strong>Medication</strong> — antidepressant medications act on the brain
          chemicals that are involved in mood regulation. A provider can discuss options,
          including those compatible with breastfeeding.
        </p>

        <h2>What can happen if postpartum depression is left untreated?</h2>
        <p>
          Left untreated, postpartum depression can last for months or years. It can
          interfere with a mother&apos;s ability to bond with her baby and may affect the
          child&apos;s development. Getting help is important for both mother and child.
        </p>

        <h2>How can family and friends help?</h2>
        <p>
          Family and friends may be the first to recognize symptoms in a new mother. They
          can encourage her to talk with a health care provider, offer emotional support
          and understanding, and help with everyday tasks such as caring for the baby and
          the home.
        </p>

        <p className="mt-8 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">
          If you or someone you know is in crisis, call or text 988 (the Suicide &amp;
          Crisis Lifeline) for free, confidential support, 24/7.
        </p>
      </article>
    </>
  );
}
