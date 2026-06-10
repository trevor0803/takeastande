import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Anxiety",
  description:
    "Understanding anxiety disorders — types, treatments, living with anxiety, and ways to make treatment more effective.",
};

export default function AnxietyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding the illness"
        title="Anxiety"
        crumbs={[{ label: "Learn More", href: "/learn-more" }]}
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          There are many different forms of anxiety and many different ways to overcome
          the problem. Anxiety isn&apos;t always a bad thing. In fact, it can motivate you
          and help you stay focused under pressure. But when worries, fears, or panic
          attacks start to get in the way of your life, you may be suffering from an
          anxiety disorder. But peace of mind may not be as far away as you think. There
          are many things you can do to get your anxiety in check and regain control of
          your life.
        </p>

        <h2>What are Anxiety Disorders?</h2>
        <p>
          Occasional anxiety is a normal part of life. You might feel anxious when faced
          with a problem at work, before taking a test, or making an important decision.
          But anxiety disorders involve more than temporary worry or fear. For a person
          with an anxiety disorder, the anxiety does not go away and can get worse over
          time. These feelings can interfere with daily activities such as job
          performance, school work, and relationships.
        </p>
        <p>
          There are a variety of anxiety disorders. Collectively they are among the most
          common mental disorders.
        </p>

        <h2>Types of Anxiety Disorders</h2>
        <ul>
          <li>
            <strong>Generalized Anxiety Disorder (GAD)</strong> — chronic, exaggerated
            worry about everyday routine life events and activities, lasting at least six
            months.
          </li>
          <li>
            <strong>Panic Disorder</strong> — sudden and repeated attacks of intense fear,
            accompanied by physical symptoms such as chest pain, heart palpitations,
            shortness of breath, dizziness or abdominal distress.
          </li>
          <li>
            <strong>Social Anxiety Disorder</strong> — overwhelming anxiety and excessive
            self-consciousness in everyday social situations.
          </li>
          <li>
            <strong>Specific Phobias</strong> — intense, irrational fear of something that
            poses little or no actual danger.
          </li>
          <li>
            <strong>Obsessive-Compulsive Disorder (OCD)</strong> — recurrent, unwanted
            thoughts and/or repetitive behaviors.
          </li>
        </ul>

        <h2>Treatments for anxiety</h2>
        <p>
          Anxiety disorders are generally treated with psychotherapy, medication, or both.
          Cognitive behavioral therapy (CBT) can help people with anxiety disorders learn
          a new way of thinking, reacting and behaving to feel less anxious. Medications
          do not cure anxiety disorders but can help relieve symptoms. The most common
          classes of medications used are anti-anxiety medications, antidepressants and
          beta-blockers. Talk with your health care provider about the best treatment for
          you.
        </p>

        <h2>Living With Anxiety</h2>
        <p>
          People with anxiety disorders can lead full, productive lives with the right
          treatment and support. Building a strong support network, practicing stress
          management, getting regular exercise, eating well and getting enough sleep all
          help reduce symptoms. Many people also find that learning relaxation techniques
          and mindfulness practices help them manage day-to-day anxiety.
        </p>

        <h2>Ways to Make Treatment More Effective</h2>
        <ul>
          <li>Keep your appointments and take medication as prescribed.</li>
          <li>Be open and honest with your provider about your symptoms.</li>
          <li>Learn about your condition so you can be an active partner in your care.</li>
          <li>Practice the coping skills you learn in therapy between sessions.</li>
          <li>Avoid caffeine, alcohol and other substances that can worsen anxiety.</li>
          <li>Lean on friends, family and support groups.</li>
          <li>Be patient — treatment takes time, and progress can be gradual.</li>
        </ul>
      </article>
    </>
  );
}
