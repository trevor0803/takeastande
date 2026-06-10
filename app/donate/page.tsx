import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import DonateCard from "@/components/DonateCard";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Donate to ST.AN.DE. Together we can help end the stigma and provide treatment, resources and support to those affected by stress, anxiety and depression.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader eyebrow="#takeastande" title="Donate to ST.AN.DE" />

      <section className="mx-auto max-w-content px-4 py-14 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="prose-stande">
            <p>
              Together we can help end the stigma and provide treatment, resources and
              support to those that are affected by stress, anxiety and depression.
            </p>
            <p>
              Your donation today provides support, education, events to raise awareness
              and resources that help improve the lives of individuals and families living
              with a mental disorder/Autism.
            </p>
            <ul>
              <li>Fund public awareness events and educational programs</li>
              <li>Provide resources to individuals, families and educators</li>
              <li>Support those affected by mental illness and autism</li>
              <li>Help end the stigma surrounding mental health conditions</li>
            </ul>
          </div>

          <DonateCard />
        </div>
      </section>
    </>
  );
}
