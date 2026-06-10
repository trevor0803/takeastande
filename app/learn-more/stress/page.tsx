import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Stress",
  description:
    "Understanding stress — what it is, how it affects the body and your overall health, and how to cope.",
};

export default function StressPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding the illness"
        title="Stress"
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          Everyone experiences stress and anxiety from time to time. Stress is any demand
          placed on your brain or physical body. When stress becomes chronic it can
          produce physical symptoms including headaches, high blood pressure, chest pain
          and loss of sleep.
        </p>

        <h2>What is stress?</h2>
        <p>
          Stress is the brain&apos;s response to any demand. Many things can trigger this
          response, including change. Changes can be positive or negative, as well as real
          or perceived. They may be recurring, short-term, or long-term and may include
          things like commuting to and from school or work every day, traveling for a
          yearly vacation, or moving to a new home. Changes can be mild and relatively
          harmless, or they can be extreme, such as being involved in violence.
        </p>

        <h2>How does stress affect the body?</h2>
        <p>
          Not all stress is bad. In a dangerous situation, stress signals the body to
          prepare to face a threat or flee to safety. In these situations, your pulse
          quickens, you breathe faster, your muscles tense and your brain uses more
          oxygen and increases activity — all functions aimed at survival. In
          non-life-threatening situations, stress can motivate people, such as when they
          need to take a test or interview for a new job.
        </p>
        <p>
          The body&apos;s stress-response system is usually self-limiting. Once a
          perceived threat has passed, hormone levels return to normal. But when stressors
          are always present and you constantly feel under attack, that fight-or-flight
          reaction stays turned on. Chronic stress can suppress functions that become
          nonessential in an emergency, such as your immune and digestive systems.
        </p>

        <h2>How does stress affect your overall health?</h2>
        <p>There are at least three different types of stress, all of which carry physical and mental health risks:</p>
        <ul>
          <li>
            <strong>Routine stress</strong> related to the pressures of work, family and
            other daily responsibilities.
          </li>
          <li>
            <strong>Stress brought about by a sudden negative change</strong>, such as
            losing a job, divorce, or illness.
          </li>
          <li>
            <strong>Traumatic stress</strong> experienced during an event such as a major
            accident, war, assault, or a natural disaster where people may be in danger of
            being seriously hurt or killed.
          </li>
        </ul>
        <p>
          The long-term activation of the stress-response system — and the overexposure to
          cortisol and other stress hormones — can disrupt almost all of your body&apos;s
          processes. Chronic routine stress may lead to serious health problems, such as
          heart disease, high blood pressure, diabetes, depression and anxiety disorder.
        </p>

        <h2>How can I cope with stress?</h2>
        <p>These tips may help you to control your stress:</p>
        <ul>
          <li>Seek help from a qualified mental health care provider if you are overwhelmed, feel you cannot cope, have suicidal thoughts, or are using drugs or alcohol to cope.</li>
          <li>Get proper health care for existing or new health problems.</li>
          <li>Stay in touch with people who can provide emotional and other support. Ask for help from friends, family and community or religious organizations.</li>
          <li>Recognize the signs of your body&apos;s response to stress, such as difficulty sleeping, increased alcohol and other substance use, being easily angered, feeling depressed and having low energy.</li>
          <li>Set priorities. Decide what must get done and what can wait, and learn to say no to new tasks if they put you into overload.</li>
          <li>Note what you have accomplished at the end of the day, not what you have been unable to do.</li>
          <li>Exercise regularly — just 30 minutes per day of gentle walking can help boost mood and reduce stress.</li>
          <li>Schedule regular times for healthy and relaxing activities.</li>
          <li>Explore stress-coping programs, which may incorporate meditation, yoga, tai chi or other gentle exercises.</li>
        </ul>

        <h2>Facts about stress</h2>
        <ul>
          <li>Stress affects everyone — young and old, rich and poor.</li>
          <li>Continued stress can disrupt your sleep and contribute to long-term health problems.</li>
          <li>Stress releases hormones such as adrenaline and cortisol that prepare the body for action.</li>
          <li>People under chronic stress are more prone to colds, infections and other illnesses.</li>
          <li>Not all stress is bad — short bursts can help you meet challenges and stay alert.</li>
          <li>Untreated chronic stress can contribute to anxiety and depression.</li>
          <li>How you respond to stress matters more than the stressor itself.</li>
          <li>Learning healthy coping skills can reduce the harmful effects of stress.</li>
        </ul>

        <h2>Tips to Manage Anxiety and Stress</h2>
        <ul>
          <li>Take a time-out — practice yoga, listen to music, meditate, get a massage, or learn relaxation techniques.</li>
          <li>Eat well-balanced meals and do not skip any meals.</li>
          <li>Limit alcohol and caffeine, which can aggravate anxiety and trigger panic attacks.</li>
          <li>Get enough sleep. When stressed, your body needs additional rest.</li>
          <li>Exercise daily to help you feel good and maintain your health.</li>
          <li>Take deep breaths. Inhale and exhale slowly.</li>
          <li>Count to 10 slowly and repeat, and count to 20 if necessary.</li>
          <li>Do your best instead of aiming for perfection, which isn&apos;t possible.</li>
          <li>Accept that you cannot control everything. Put your stress in perspective.</li>
          <li>Welcome humor — a good laugh goes a long way.</li>
          <li>Maintain a positive attitude and replace negative thoughts with positive ones.</li>
          <li>Get involved — volunteer or find another way to be active in your community.</li>
          <li>Learn what triggers your anxiety, and write it down to find patterns.</li>
          <li>Talk to someone. Tell friends and family you&apos;re feeling overwhelmed, or seek professional help.</li>
        </ul>
      </article>
    </>
  );
}
