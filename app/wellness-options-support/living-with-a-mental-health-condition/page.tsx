import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Living With A Mental Health Condition",
  description:
    "Living with a mental health condition — disclosing to others, reasons to talk, when and who to tell, at work, in personal relationships, and how to talk about it.",
};

export default function LivingWithPage() {
  return (
    <>
      <PageHeader
        title="Living With A Mental Health Condition"
        crumbs={[
          { label: "Wellness Options & Support", href: "/wellness-options-support" },
        ]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          1 in 5 American adults experience some form of mental illness in any given year,
          and serious mental health conditions affect 1 in 20 adults. Misconceptions about
          mental illness can create additional challenges. Yet through developing and
          following a treatment plan, you can dramatically reduce many of your symptoms and
          live a full and meaningful life.
        </p>

        <h2>Disclosing to Others</h2>
        <p>
          Deciding whether to tell people about your mental health condition is a personal
          choice. There is no right or wrong answer, and you get to decide how much you
          share, with whom, and when.
        </p>

        <h2>Reasons to Talk with Others</h2>
        <ul>
          <li>To receive emotional support and understanding</li>
          <li>To ask for help with daily tasks during difficult times</li>
          <li>To request accommodations at work or school</li>
          <li>To educate others and help reduce stigma</li>
          <li>To strengthen relationships through honesty</li>
        </ul>
        <p>
          There can also be reasons for caution, such as a fear of judgment, so it&apos;s
          worth thinking through what you hope to gain from the conversation.
        </p>

        <h2>When to Tell</h2>
        <p>
          A good time to disclose is when you&apos;re well. Talking about your experience
          when you are feeling stable helps provide a calm environment to introduce
          whomever you speak with to the idea, and gives them time to adjust and respond
          thoughtfully.
        </p>

        <h2>Who to Tell</h2>
        <p>
          Start with people you trust and who have shown they can be supportive. You might
          begin with one close friend or family member before deciding whether to tell
          others.
        </p>

        <h2>At Work</h2>
        <p>
          Disclosing at work is a personal decision. You may choose to tell a supervisor or
          human resources if you need accommodations, or you may decide to keep your health
          information private. Knowing your rights can help you make the choice that&apos;s
          best for you.
        </p>

        <h2>In Personal Relationships</h2>
        <p>
          Sharing with partners, family, and close friends can deepen understanding and
          support. Decide in advance what parts of your experience you&apos;ll talk about
          and what parts you won&apos;t, so you can set comfortable boundaries.
        </p>

        <h2>How and What to Talk About</h2>
        <p>Consider including three components in your conversation:</p>
        <ul>
          <li>
            <strong>Process talk</strong> — let the person know you want to share something
            important and how you&apos;d like them to listen.
          </li>
          <li>
            <strong>Specific problems</strong> — describe what you&apos;re experiencing in
            concrete terms.
          </li>
          <li>
            <strong>Suggestions for support</strong> — explain what would actually help,
            whether it&apos;s listening, practical help, or simply checking in.
          </li>
        </ul>
        <p>
          Remember to decide in advance what parts of your experience you&apos;ll talk
          about and what parts you won&apos;t. You are always in control of your own story.
        </p>
      </article>
    </>
  );
}
