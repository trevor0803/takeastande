import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Steps To Recovery",
  description:
    "Recovery is possible. Understand what recovery is, the four dimensions of recovery, and how to develop a recovery plan.",
};

export default function StepsToRecoveryPage() {
  return (
    <>
      <PageHeader
        title="Steps To Recovery"
        crumbs={[
          { label: "Wellness Options & Support", href: "/wellness-options-support" },
        ]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          Recovery is possible. Most people with mental health problems can get better.
          Treatment and recovery are ongoing processes that happen over time. The first
          step is getting help.
        </p>

        <h2>What is Recovery?</h2>
        <p>
          Recovery from mental disorders and/or substance abuse disorders is a process of
          change through which individuals:
        </p>
        <ul>
          <li>Improve their health and wellness</li>
          <li>Live a self-directed life</li>
          <li>Strive to achieve their full potential</li>
        </ul>

        <h2>Four Dimensions of Recovery</h2>
        <p>Four major dimensions support a life in recovery:</p>
        <ul>
          <li>
            <strong>Health</strong> — make informed, healthy choices that support physical
            and emotional wellbeing.
          </li>
          <li>
            <strong>Home</strong> — have a stable and safe place to live.
          </li>
          <li>
            <strong>Purpose</strong> — engage in meaningful daily activities, such as a job
            or school, volunteering, caring for your family, or being creative. Work for
            independence, income, and resources to participate in society.
          </li>
          <li>
            <strong>Community</strong> — build relationships and social networks that
            provide support.
          </li>
        </ul>

        <h2>Develop a Recovery Plan</h2>
        <p>
          If you are struggling with a mental health problem, you may want to develop a
          written recovery plan. A recovery plan helps you take charge of your wellbeing
          and gives you a clear path to follow when things become difficult.
        </p>

        <h2>Benefits of a Recovery plan</h2>
        <ul>
          <li>Enable you to identify goals for achieving wellness</li>
          <li>Specify what you can do to reach those goals</li>
          <li>Include daily activities as well as longer term goals</li>
          <li>Track any changes in your mental health problem</li>
          <li>
            Identify triggers or other stressful events that can make you feel worse, and
            help you learn how to manage them
          </li>
        </ul>
      </article>
    </>
  );
}
