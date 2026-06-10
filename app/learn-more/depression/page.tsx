import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Depression",
  description:
    "Understanding depression — types, causes, signs and symptoms, who is at risk, diagnosis, treatments and living with depression.",
};

export default function DepressionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding the illness"
        title="Depression"
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2>What Is Depression?</h2>
        <p>
          Everyone occasionally feels blue or sad. But these feelings are usually
          short-lived and pass within a couple of days. When you have depression, it
          interferes with daily life and causes pain for both you and those who care about
          you. Depression is a common but serious illness. Most people with severe
          depression can get better with treatment.
        </p>

        <h2>There are several forms of depressive disorders</h2>
        <ul>
          <li>
            <strong>Major depression</strong> — severe symptoms that interfere with your
            ability to work, sleep, study, eat and enjoy life. An episode can occur only
            once in a person&apos;s lifetime, but more often a person has several episodes.
          </li>
          <li>
            <strong>Persistent depressive disorder</strong> — a depressed mood that lasts
            for at least two years.
          </li>
          <li>
            <strong>Bipolar disorder</strong> — characterized by cycling mood changes from
            extreme highs (mania) to extreme lows (depression).
          </li>
          <li>
            <strong>Psychotic depression</strong> — severe depression plus some form of
            psychosis, such as having false beliefs (delusions) or hearing or seeing
            things others cannot (hallucinations).
          </li>
          <li>
            <strong>Postpartum depression</strong> — much more serious than the
            &ldquo;baby blues,&rdquo; affecting 10 to 15 percent of women after giving
            birth.
          </li>
          <li>
            <strong>Seasonal affective disorder (SAD)</strong> — depression during the
            winter months, when there is less natural sunlight.
          </li>
        </ul>

        <h2>Causes</h2>
        <p>
          Depression does not have a single cause. It can be triggered by a combination of
          genetic, biological, environmental and psychological factors. Trauma, loss of a
          loved one, a difficult relationship, or any stressful situation may trigger a
          depressive episode. Brain-imaging technologies have shown that the brains of
          people who have depression look different, but these images cannot, on their
          own, reveal the causes of depression.
        </p>

        <h2>Signs &amp; Symptoms</h2>
        <ul>
          <li>Persistent sad, anxious, or &ldquo;empty&rdquo; feelings</li>
          <li>Feelings of hopelessness or pessimism</li>
          <li>Feelings of guilt, worthlessness, or helplessness</li>
          <li>Irritability, restlessness</li>
          <li>Loss of interest in activities or hobbies once pleasurable, including sex</li>
          <li>Fatigue and decreased energy</li>
          <li>Difficulty concentrating, remembering details, and making decisions</li>
          <li>Insomnia, early-morning wakefulness, or excessive sleeping</li>
          <li>Overeating, or appetite loss</li>
          <li>Thoughts of suicide, suicide attempts</li>
          <li>Aches or pains, headaches, cramps, or digestive problems that do not ease even with treatment</li>
        </ul>

        <h2>Who Is At Risk?</h2>
        <p>
          Major depression affects about 6.7 percent of U.S. adults in a given year.
          Women are 70 percent more likely than men to experience depression during their
          lifetime. Depression can affect anyone, regardless of age, background or
          circumstances.
        </p>

        <h2>Diagnosis</h2>
        <p>
          The first step is to see your doctor or mental health professional. A physical
          examination, interview and lab tests can rule out other conditions that may have
          the same symptoms. The provider will then conduct a psychological evaluation,
          discussing your symptoms and family history of mental illness.
        </p>

        <h2>Treatments</h2>
        <h3>Medication</h3>
        <p>
          Antidepressants are medicines that treat depression. They may help improve the
          way your brain uses certain chemicals that control mood or stress. It may take
          several weeks for antidepressants to work, and you should continue taking them as
          prescribed even after you feel better.
        </p>
        <h3>Psychotherapy</h3>
        <p>
          Several types of psychotherapy — or &ldquo;talk therapy&rdquo; — can help people
          with depression. Cognitive-behavioral therapy (CBT) and interpersonal therapy
          (IPT) are examples of evidence-based approaches.
        </p>
        <h3>Electroconvulsive therapy and other brain stimulation therapies</h3>
        <p>
          For severe depression that does not respond to other treatments,
          electroconvulsive therapy (ECT) and newer brain stimulation methods may be used
          under the care of a medical professional.
        </p>

        <h2>Living With Depression</h2>
        <p>
          Depression affects people differently across their lives. Women may experience
          depression influenced by hormonal changes. Men may be more likely to mask
          symptoms through irritability, anger, or substance use. Older adults may show
          atypical presentations and physical complaints. Children and teens may display
          behavioral changes and face identity-related vulnerabilities.
        </p>

        <h3>How can I help a loved one who is depressed?</h3>
        <ul>
          <li>Offer emotional support, understanding, patience, and encouragement.</li>
          <li>Talk to him or her, and listen carefully.</li>
          <li>Never dismiss feelings, but point out realities and offer hope.</li>
          <li>Never ignore comments about suicide, and report them to a therapist or doctor.</li>
          <li>Invite your loved one out for walks, outings and other activities.</li>
          <li>Provide assistance in getting to appointments.</li>
          <li>Remind your loved one that, with time and treatment, the depression will lift.</li>
        </ul>

        <h3>How can I help myself if I am depressed?</h3>
        <ul>
          <li>Get evaluated and treated promptly.</li>
          <li>Exercise and engage in activities you used to enjoy.</li>
          <li>Set realistic goals for yourself.</li>
          <li>Break large tasks into small ones, and do what you can as you can.</li>
          <li>Spend time with other people and confide in a trusted friend or relative.</li>
          <li>Expect your mood to improve gradually, not immediately.</li>
          <li>Postpone important decisions until you feel better.</li>
          <li>Continue to educate yourself about depression.</li>
        </ul>

        <p className="mt-8 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">
          If you or someone you know is in crisis or thinking about suicide, call or text
          988 (the Suicide &amp; Crisis Lifeline) for free, confidential support, 24/7.
        </p>
      </article>
    </>
  );
}
