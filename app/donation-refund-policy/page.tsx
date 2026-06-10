import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donation & Refund Policy",
  description:
    "ST.AN.DE donation and refund terms and conditions, including donor privacy and grant distribution.",
};

export default function DonationRefundPolicyPage() {
  return (
    <>
      <PageHeader
        title="Donation & Refund Policy"
        intro="ST.AN.DE. – Stress, Anxiety And Depression Awareness Refund Terms & Conditions (Updated May 2016)"
      />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2>Donation Terms</h2>
        <p>
          All donations made through the site are final, irrevocable and non-refundable.
          Funds go to a donor-advised fund, and donors do not receive goods or services in
          return for their contributions.
        </p>

        <h2>Donor Privacy</h2>
        <p>
          We collect names, addresses, emails, and transaction details. If a donor wishes
          for their information not to be disclosed to the recipient nonprofit, they may
          select the anonymous giving option when it is available. Large donations may
          appear on IRS Form 990 filings.
        </p>

        <h2>Organization Eligibility</h2>
        <p>
          Eligible recipients are generally public charities under IRC section 501(c)(3),
          excluding trusts and private non-operating foundations. We use databases such as
          GuideStar and the IRS Exempt Organization Business Master File to verify status.
        </p>

        <h2>Grant Distribution</h2>
        <p>
          Grants to organizations are typically made once per month, and are processed no
          later than the 15th of the month following receipt of the donation. Grants over
          $50,000 undergo extended review. If an organization becomes ineligible, funds are
          redirected to alternate charitable causes.
        </p>

        <h2>Contact</h2>
        <p>
          Email: <a href="mailto:standeupemail@takeastande.org">standeupemail@takeastande.org</a>
          <br />
          Phone: <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>{site.phone}</a>
        </p>
      </article>
    </>
  );
}
