import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms",
  description: "ST.AN.DE Terms of Use.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Use" />

      <article className="prose-stande mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p>
          The ST.AN.DE Web site is a complimentary information service provided by
          ST.AN.DE. as a convenience to users, on the condition that users accept the terms
          set out below. ST.AN.DE reserves the right to modify these terms at any time, and
          your use of the site constitutes acceptance of those terms.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          You agree to hold harmless ST.AN.DE and its personnel from all claims arising out
          of or related to your access or use of the website. ST.AN.DE is not responsible
          for decisions made based on information provided on the site and denies liability
          for any consequential, special or similar damages.
        </p>

        <h2>Disclaimer on Professional Advice</h2>
        <p>
          The content on this site is intended as a supplement to, and NOT a substitute
          for, the knowledge, skill and judgment of qualified psychiatrists, psychologists,
          physicians and health care professionals. Information is presented AS IS and
          without warranty, express or implied. Always consult a qualified healthcare
          professional regarding any medical concerns.
        </p>

        <h2>Disclaimer of Warranty</h2>
        <p>
          ST.AN.DE explicitly disclaims any warranty of accuracy, completeness, currency,
          reliability, merchantability or fitness for a particular purpose, including any
          warranties regarding viruses or other harmful elements.
        </p>

        <h2>Endorsements</h2>
        <p>
          Opinions expressed on the site are not necessarily those of ST.AN.DE. or endorsed
          by ST.AN.DE. External links are provided as a convenience only and do not
          constitute an endorsement.
        </p>

        <h2>Usage of Content</h2>
        <p>
          All website content is proprietary to ST.AN.DE. Reprints require credit
          attribution, prohibit resale for profit, and require submission of copies.
          Content sourced from others requires original permissions. Automated copying, web
          scraping, and mirroring are prohibited without prior permission. Stock photos used
          on the site are not endorsements.
        </p>

        <h2>Jurisdiction</h2>
        <p>
          The website operates under Florida law. All disputes fall under the exclusive
          personal jurisdiction and venue of the state and/or federal courts located
          closest in proximity to the ST.AN.DE. National Office in Sunrise, Florida.
        </p>

        <h2>Use of Discussion Groups / Bulletin Boards</h2>
        <p>
          ST.AN.DE provides discussion spaces but expressly disclaims responsibility for and
          liabilities resulting from any information or communications from and between
          users. Users are individually liable for content they post. Discussion guidelines
          include:
        </p>
        <ol>
          <li>
            No unlawful, threatening, abusive, harassing, defamatory, vulgar, or obscene
            messages, especially those aimed at gender, race, color, sexual orientation,
            national origin, religious views or disability. We reserve the right to remove
            such content.
          </li>
          <li>
            No unsolicited promotional materials, spam, chain mail, or pyramid schemes,
            which may be deleted immediately.
          </li>
          <li>
            Disagree respectfully rather than resorting to name-calling or personal
            attacks.
          </li>
          <li>
            Protect privacy — avoid posting personal contact information or requesting it
            from others.
          </li>
          <li>
            Posted opinions don&apos;t represent ST.AN.DE views, and we may report suspected
            harm.
          </li>
          <li>Off-topic posting may result in removal and possible suspension.</li>
          <li>
            Staff members posting non-public or off-topic information face suspension and
            corrective action.
          </li>
        </ol>

        <h2>Conduct</h2>
        <p>
          Users may not commit fraudulent activities or violate any law, statute, ordinance
          or regulation. Communications may not be defamatory, libelous, threatening,
          harassing, or obscene, or contain malicious code.
        </p>

        <h2>Age Restriction</h2>
        <p>
          Public areas are accessible to all ages. Restricted areas require users to be 13
          years of age and older. ST.AN.DE disclaims liability for underage access
          violations.
        </p>

        <h2>User Content Submissions</h2>
        <p>
          ST.AN.DE invites users to contribute videos and narratives. You may encounter
          User Content that you find offensive, objectionable, harmful, inaccurate or
          deceptive, and you assume the associated risks.
        </p>

        <h2>Your User Content</h2>
        <p>
          By submitting content, you grant ST.AN.DE a worldwide, perpetual, irrevocable,
          non-exclusive, royalty-free, sub-licensable through multiple tiers, and
          transferable license to use the material. You retain ownership but cannot
          guarantee confidentiality or anonymity. Videos can be disabled through YouTube
          deletion; other content requires an email request to stande@takeastande.org.
          ST.AN.DE reserves the right to delete content for any reason (or for no reason),
          without notice and at its sole discretion.
        </p>

        <h2>Submitted Materials</h2>
        <p>
          Unless requested otherwise, ST.AN.DE prefers not to receive confidential
          information. Any submissions (ideas, suggestions, business plans, creative works)
          grant the organization a royalty-free, unrestricted, worldwide, perpetual,
          irrevocable, non-exclusive, and fully transferable, assignable, and sublicensable
          right and license for use, including for commercial purposes. Submitters warrant
          that they own or have the necessary rights to the materials.
        </p>

        <h2>Extended Profile Content and Image Submissions</h2>
        <p>
          Profile content and images receive licenses identical to the User Content
          provisions above. Submitters warrant that they own or have the necessary rights to
          authorize ST.AN.DE&apos;s use.
        </p>

        <h2>Extended Profile Content Disclaimer</h2>
        <p>
          Content in extended profiles does not represent the views of ST.AN.DE. or imply
          endorsement by ST.AN.DE. Users hold the organization harmless from claims related
          to access to, or reliance on, profile information.
        </p>
      </article>
    </>
  );
}
