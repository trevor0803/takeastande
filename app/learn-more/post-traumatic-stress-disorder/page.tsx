import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Post Traumatic Stress Disorder",
  description:
    "Understanding PTSD — causes, signs and symptoms, who is at risk, diagnosis, treatments, treatment after mass trauma, and living with PTSD.",
};

export default function PtsdPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding the illness"
        title="Post Traumatic Stress"
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2>What is Post-traumatic Stress Disorder (PTSD)?</h2>
        <p>
          When in danger, it&apos;s natural to feel afraid. This fear triggers many
          split-second changes in the body to prepare to defend against the danger or to
          avoid it. This &ldquo;fight-or-flight&rdquo; response is a healthy reaction
          meant to protect a person from harm. But in PTSD, this reaction is changed or
          damaged. People who have PTSD may feel stressed or frightened even when they are
          no longer in danger.
        </p>
        <p>
          PTSD develops after a terrifying ordeal that involved physical harm or the
          threat of physical harm. The person who develops PTSD may have been the one who
          was harmed, the harm may have happened to a loved one, or the person may have
          witnessed a harmful event. PTSD was first brought to public attention in
          relation to war veterans, but it can result from a variety of traumatic
          incidents, such as mugging, rape, torture, being kidnapped or held captive,
          child abuse, car accidents, train wrecks, plane crashes, bombings, or natural
          disasters such as floods or earthquakes.
        </p>

        <h2>Causes</h2>
        <h3>Genes</h3>
        <p>Some studies focus on genes that play a role in creating fear memories, including:</p>
        <ul>
          <li><strong>Stathmin</strong>, a protein needed to form fear memories.</li>
          <li><strong>GRP (gastrin-releasing peptide)</strong>, a signaling chemical in the brain released during emotional events.</li>
          <li><strong>5-HTTLPR</strong>, a gene that controls levels of serotonin, a brain chemical related to mood.</li>
        </ul>
        <h3>Brain Areas</h3>
        <p>
          The amygdala is known for its role in emotion, learning, and memory — it appears
          active in fear acquisition. The prefrontal cortex is involved in storing
          extinction memories and dampening the fear response. Environmental factors,
          childhood trauma, personality traits, and the level of social support a person
          has all influence whether PTSD develops.
        </p>

        <h2>The Next Steps for PTSD Research</h2>
        <p>
          Recent research emphasizes prevention through new medications, cognitive
          enhancement, and personalized treatments. Continued gene research and
          improvements in brain imaging may enable earlier detection and more targeted
          interventions.
        </p>

        <h2>Signs &amp; Symptoms</h2>
        <p>Symptoms generally fall into three categories:</p>
        <h3>1. Re-experiencing symptoms</h3>
        <ul>
          <li>Flashbacks — reliving the trauma over and over, including physical symptoms like a racing heart or sweating</li>
          <li>Bad dreams or nightmares</li>
          <li>Frightening thoughts</li>
        </ul>
        <h3>2. Avoidance symptoms</h3>
        <ul>
          <li>Staying away from places, events, or objects that are reminders of the experience</li>
          <li>Feeling emotionally numb</li>
          <li>Feeling strong guilt, depression, or worry</li>
          <li>Losing interest in activities that were enjoyable in the past</li>
          <li>Having trouble remembering the dangerous event</li>
        </ul>
        <h3>3. Hyperarousal symptoms</h3>
        <ul>
          <li>Being easily startled</li>
          <li>Feeling tense or &ldquo;on edge&rdquo;</li>
          <li>Having difficulty sleeping, and/or having angry outbursts</li>
        </ul>
        <p>
          In young children, symptoms can include bedwetting after being toilet-trained,
          forgetting how or being unable to talk, acting out the scary event during
          playtime, or being unusually clingy with a parent or other adult. Older children
          and teens are more likely to show symptoms similar to those seen in adults, and
          may develop disruptive, disrespectful, or destructive behaviors. They may feel
          guilty for not preventing injury or deaths.
        </p>

        <h2>Who Is At Risk?</h2>
        <p>
          PTSD can occur at any age. Women are more likely to develop PTSD than men, and
          there is some evidence that susceptibility may run in families. The disorder can
          follow direct harm, witnessing harm to others, or the sudden, unexpected death
          of a loved one.
        </p>
        <p><strong>Risk factors include:</strong></p>
        <ul>
          <li>Living through dangerous events and traumas</li>
          <li>Having a history of mental illness</li>
          <li>Seeing another person hurt, or seeing a dead body</li>
          <li>Feeling horror, helplessness, or extreme fear</li>
          <li>Having little or no social support after the event</li>
          <li>Dealing with extra stress after the event, such as loss of a loved one, pain and injury, or loss of a job or home</li>
        </ul>
        <p><strong>Resilience factors that may reduce risk include:</strong></p>
        <ul>
          <li>Seeking out support from other people, such as friends and family</li>
          <li>Finding a support group after a traumatic event</li>
          <li>Feeling good about one&apos;s own actions in the face of danger</li>
          <li>Having a positive coping strategy, or a way of getting through the bad event and learning from it</li>
          <li>Being able to act and respond effectively despite feeling fear</li>
        </ul>

        <h2>Diagnosis</h2>
        <p>
          Symptoms usually begin early, within three months of the traumatic incident, but
          sometimes they begin years afterward. To be diagnosed with PTSD, an adult must
          have all of the following for at least one month:
        </p>
        <ul>
          <li>At least one re-experiencing symptom</li>
          <li>At least three avoidance symptoms</li>
          <li>At least two hyperarousal symptoms</li>
          <li>Symptoms that make it hard to go about daily life, go to school or work, be with friends, and take care of important tasks</li>
        </ul>
        <p>
          PTSD is often accompanied by depression, substance abuse, or one or more other
          anxiety disorders. A psychiatrist or psychologist with experience in treating
          mental illness can diagnose PTSD.
        </p>

        <h2>Treatments</h2>
        <p>
          The main treatments are psychotherapy (&ldquo;talk&rdquo; therapy), medications,
          or both. Treatment usually lasts 6 to 12 weeks but can take longer. Support from
          family and friends is an important part of recovery.
        </p>
        <h3>Cognitive Behavioral Therapy (CBT)</h3>
        <ul>
          <li><strong>Exposure therapy</strong> — helps people face and control their fear by safely exposing them to the trauma they experienced, using mental imagery, writing, or visits to the place where the event happened.</li>
          <li><strong>Cognitive restructuring</strong> — helps people make sense of the bad memories and look at what happened in a realistic way, addressing unwarranted guilt and shame.</li>
          <li><strong>Stress inoculation training</strong> — teaches anxiety-reduction skills to reduce PTSD symptoms and to help correct inaccurate ways of looking at the trauma.</li>
        </ul>
        <h3>How Talk Therapies Help</h3>
        <ul>
          <li>Teach about trauma and its effects</li>
          <li>Use relaxation and anger-control skills</li>
          <li>Provide tips for better sleep, diet, and exercise habits</li>
          <li>Help people identify and deal with guilt, shame, and other feelings about the event</li>
          <li>Focus on changing how people react to their PTSD symptoms</li>
        </ul>
        <h3>Medications</h3>
        <p>
          Some medications can help reduce PTSD symptoms by managing feelings of sadness,
          worry, anger, and emotional numbness. Medications can help people participate
          more fully in therapy, but they affect everyone differently and may cause side
          effects. A medical professional must supervise all dosage adjustments.
        </p>
        <p className="rounded-md bg-slate-50 px-4 py-3 text-sm italic text-slate-600">
          This information is for general awareness only and is not medical advice. Always
          talk to a doctor, psychiatrist, or qualified healthcare provider about medication
          options, side effects, and what is best for your situation.
        </p>

        <h2>Treatment After Mass Trauma</h2>
        <p>
          Large-scale disasters require systematic support: safe locations, medical care,
          food and water, contact with loved ones, and information about available
          assistance. Brief versions of CBT can help severely distressed individuals.
          Psychological first aid aims for safety, connection to resources, and stress
          reduction. Single-session debriefing may increase rather than reduce distress.
          Mass trauma also affects hospital capacity and provider wellbeing, which can
          sometimes prevent timely treatment.
        </p>

        <h2>Living With PTSD</h2>
        <p>
          People living with PTSD often describe a delayed emotional response to trauma,
          followed by flashbacks that feel like overwhelming sensory experiences, and
          persistent anxiety around anniversary dates. With support and treatment, people
          can learn to manage symptoms and reclaim their lives.
        </p>

        <p className="mt-8 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">
          If you or someone you know is in crisis, call or text 988 (the Suicide &amp;
          Crisis Lifeline) for free, confidential support, 24/7.
        </p>
      </article>
    </>
  );
}
