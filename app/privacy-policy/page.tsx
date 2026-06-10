import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ST.AN.DE privacy policy. We are committed to protecting your privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>We are committed to protecting your privacy.</p>
        <p>
          We gather certain information from visitors to enhance the experience on our
          website. We maintain your privacy through security technologies and policies
          designed to prevent unauthorized use of your personal data.
        </p>

        <h2>Information Collection and Use</h2>
        <p>
          We track which sections of the website visitors access and collect information
          that is voluntarily submitted, such as newsletter signups and requests for
          information. Collected data undergoes internal review and is either discarded or
          used to contact users. All registration information remains confidential.
        </p>
        <p>
          Personal details are only gathered when users voluntarily provide them (for
          example, through registration forms or feedback). This information is used to
          send email reminders and potentially relevant communications. Users may
          unsubscribe through the registration section or by requesting removal in a reply
          to any email.
        </p>
        <p>
          We monitor usage patterns and compile statistical aggregates for internal
          business purposes, including improving our website and services.
        </p>

        <h2>Privacy Protection</h2>
        <p>
          We do not sell or exchange names or any other personally identifiable information
          about our online network members with, for example, mass marketers. Aggregate
          usage data stripped of identifying information may be shared with third parties
          for reporting and marketing purposes. Limited personal information may be shared
          confidentially with third parties who perform specific tasks on our behalf, such
          as email list maintenance.
        </p>

        <h2>Cookie Usage</h2>
        <p>
          Cookies store information on your computer for record-keeping purposes. These
          tools help us identify the most popular sections of the website and guide
          improvements to your experience.
        </p>

        <h2>Third-Party Links</h2>
        <p>
          Our site provides links to external websites. We cannot guarantee the content or
          privacy practices of those websites and encourage you to review the privacy
          policies of any linked sites independently.
        </p>
      </article>
    </>
  );
}
