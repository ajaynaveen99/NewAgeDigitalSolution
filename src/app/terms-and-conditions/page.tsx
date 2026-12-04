import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { LegalPage, type LegalSection } from "@/components/sections/legal-page";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description:
    "The terms governing your use of the New Age Digital Solutions website and the services we provide.",
  path: "/terms-and-conditions",
});

const { address } = siteConfig.contact;

/**
 * TEMPLATE CONTENT — must be reviewed by a qualified lawyer before launch.
 * These clauses are a reasonable starting point, not legal advice, and they
 * are not tailored to your actual contracts, jurisdiction or liability
 * position. Have a lawyer check every section — particularly liability,
 * IP ownership and governing law.
 */
const sections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: [
      `By accessing or using this website, you agree to these terms. If you do not agree with them, please do not use the site.`,
      `These terms govern your use of the website only. Engagements for services are governed by a separate written agreement signed by both parties. Where that agreement conflicts with these terms, the signed agreement takes precedence.`,
    ],
  },
  {
    heading: "Use of this website",
    body: ["You may use this website for lawful purposes only. You agree not to:"],
    list: [
      "Use the site in a way that breaches any applicable law or regulation.",
      "Attempt to gain unauthorised access to the site, its servers, or any connected system.",
      "Introduce malware, or any code intended to damage or disrupt the site.",
      "Scrape, harvest or systematically extract content or data without our written permission.",
      "Impersonate any person or entity, or misrepresent your affiliation with one.",
      "Use automated systems to send requests at a rate that could impair the site for others.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "All content on this website — text, design, graphics, logos, code and their arrangement — is owned by us or licensed to us, and is protected by intellectual property law.",
      "You may view and print pages for your own reference. You may not reproduce, distribute, modify or create derivative works from any part of this site for commercial purposes without our prior written consent.",
      "Client project intellectual property is addressed separately in each engagement agreement. In our standard terms, ownership of custom-developed source code and deliverables transfers to the client on final payment.",
    ],
  },
  {
    heading: "Services and engagements",
    body: [
      "Information on this website about our services is provided for general guidance. It is not an offer, and it does not create a contract.",
      "Any engagement begins only when both parties sign a written agreement setting out scope, deliverables, timelines, fees and payment terms. Estimates given informally or during a consultation are indicative and non-binding until that agreement is signed.",
    ],
  },
  {
    heading: "Fees and payment",
    body: [
      "Fees, payment schedules and milestones are defined in each engagement agreement. Unless that agreement states otherwise, invoices are payable within 30 days of the invoice date.",
      "We reserve the right to suspend work on overdue accounts, having given reasonable written notice first.",
    ],
  },
  {
    heading: "Confidentiality",
    body: [
      "Both parties will keep confidential any non-public information disclosed during discussions or an engagement, and will use it only for the purpose it was shared.",
      "This obligation does not extend to information that is or becomes public through no fault of the receiving party, was already lawfully known to it, or must be disclosed by law.",
    ],
  },
  {
    heading: "Warranties and disclaimers",
    body: [
      "This website is provided on an 'as is' and 'as available' basis. While we work to keep it accurate and available, we do not warrant that it will be uninterrupted, error-free, or free of harmful components.",
      "Content on this site is general information, not professional advice. Do not rely on it as the sole basis for a business decision without seeking advice specific to your circumstances.",
      "Warranties covering delivered work are set out in the relevant engagement agreement, not here.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the fullest extent permitted by law, we are not liable for any indirect, incidental, special or consequential loss — including lost profits, lost revenue or lost data — arising from your use of this website.",
      "Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for any liability that cannot lawfully be excluded.",
      "Liability arising from a services engagement is governed by the limitation clause in the applicable engagement agreement.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This website may link to third-party sites. Those links are provided for convenience. We do not control those sites, we do not endorse their content, and we accept no responsibility for them.",
    ],
  },
  {
    heading: "Indemnity",
    body: [
      "You agree to indemnify us against any claim, loss or expense arising from your breach of these terms or your unlawful use of this website.",
    ],
  },
  {
    heading: "Termination",
    body: [
      "We may suspend or withdraw access to this website at any time without notice. Termination of an engagement is governed by the notice provisions in the applicable engagement agreement.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      `These terms are governed by the laws of India. The courts of ${address.city}, ${address.state} have exclusive jurisdiction over any dispute arising from them.`,
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may revise these terms at any time. The version published on this page is the one in force. Continuing to use the site after a change means you accept the revised terms, so please check this page periodically.",
    ],
  },
  {
    heading: "Contact us",
    body: [
      `Questions about these terms? Email ${siteConfig.contact.email}.`,
      `${siteConfig.legalName}, ${address.line1}, ${address.line2}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      description="The terms governing your use of this website and the basis on which we provide our services."
      lastUpdated="16 July 2026"
      intro={`These terms and conditions govern your use of the ${siteConfig.legalName} website. Please read them carefully. By using this site you accept them in full.`}
      sections={sections}
    />
  );
}
