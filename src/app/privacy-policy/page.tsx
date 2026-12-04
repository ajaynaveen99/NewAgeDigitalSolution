import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { LegalPage, type LegalSection } from "@/components/sections/legal-page";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How New Age Digital Solutions Private Limited collects, uses, stores and protects your personal information.",
  path: "/privacy-policy",
});

const { address } = siteConfig.contact;

/**
 * TEMPLATE CONTENT — must be reviewed by a qualified lawyer before launch.
 * The sections below cover the usual ground, but they are not legal advice and
 * are not tailored to your actual data practices (DPDP Act 2023, GDPR, or any
 * other regime that applies to you). Check every clause against what your
 * business genuinely does with personal data.
 */
const sections: LegalSection[] = [
  {
    heading: "Information we collect",
    body: [
      "We collect information you give us directly, and a limited amount of technical information collected automatically when you use this website.",
    ],
    list: [
      "Information you provide: name, business email, phone number, company name, and any details you include in an enquiry or job application.",
      "Technical information: IP address, browser type and version, device type, operating system, and the pages you visit on this site.",
      "Communication records: correspondence between you and our team, retained so we can service your enquiry.",
    ],
  },
  {
    heading: "How we use your information",
    body: ["We use the information we collect for the following purposes, and no others:"],
    list: [
      "Responding to your enquiry and providing the services you request.",
      "Assessing job applications and communicating with candidates.",
      "Improving this website and understanding how it is used.",
      "Meeting our legal, accounting and regulatory obligations.",
      "Sending service communications relating to a project you have engaged us for.",
    ],
  },
  {
    heading: "Legal basis for processing",
    body: [
      "Where the law requires us to identify a legal basis for processing your personal data, we rely on one of the following: your consent; the necessity of processing to perform a contract with you; our legitimate interests in operating and improving our business, where those interests are not overridden by your rights; or compliance with a legal obligation.",
    ],
  },
  {
    heading: "How we share information",
    body: [
      "We do not sell your personal information. We do not share it with third parties for their own marketing purposes.",
      "We share information only in these circumstances:",
    ],
    list: [
      "With service providers who process data on our behalf (such as hosting, email delivery and analytics providers), under contracts that restrict their use of it.",
      "Where we are legally required to do so by a court, regulator or law enforcement authority.",
      "With your explicit consent, for any purpose you have agreed to.",
      "In connection with a merger, acquisition or sale of assets, where the receiving party is bound by this policy.",
    ],
  },
  {
    heading: "Data security",
    body: [
      "We apply technical and organisational measures appropriate to the sensitivity of the data we hold: encryption in transit, access control on a least-privilege basis, and regular review of our security practices.",
      "No method of transmission or storage is completely secure. While we take security seriously, we cannot guarantee absolute security, and we will notify you and the relevant authority of any breach affecting your data where the law requires it.",
    ],
  },
  {
    heading: "Data retention",
    body: [
      "We keep personal information only as long as we need it for the purpose it was collected, or as long as the law requires us to.",
    ],
    list: [
      "Enquiry data: retained for up to 24 months from the last contact, unless you become a client.",
      "Client project data: retained for the duration of the engagement and for the period required by contract and tax law afterwards.",
      "Job application data: retained for up to 12 months, so we can contact you about suitable future roles. Tell us if you would rather we did not.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Subject to the law that applies to you, you have rights over the personal data we hold about you. To exercise any of them, email us at the address below — we will respond within the period the law requires.",
    ],
    list: [
      "Access — request a copy of the personal data we hold about you.",
      "Correction — ask us to correct information that is inaccurate or incomplete.",
      "Erasure — ask us to delete your personal data, where we have no overriding legal reason to keep it.",
      "Restriction — ask us to limit how we use your data.",
      "Objection — object to processing based on our legitimate interests.",
      "Portability — receive your data in a structured, commonly used, machine-readable format.",
      "Withdraw consent — where we rely on consent, withdraw it at any time.",
    ],
  },
  {
    heading: "Cookies and tracking",
    body: [
      "This website uses only the cookies necessary for it to function. We do not use advertising cookies, and we do not track you across other websites.",
      "If we introduce analytics or marketing cookies in future, we will update this policy and ask for your consent before setting them. You can control cookies through your browser settings at any time.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This site links to external websites, including our social media profiles. We are not responsible for the privacy practices or the content of those sites. We encourage you to read the privacy policy of every site you visit.",
    ],
  },
  {
    heading: "Children's privacy",
    body: [
      "Our services are directed at businesses, not individuals under 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, contact us and we will delete it.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy to reflect changes in our practices or the law. When we do, we will revise the 'last updated' date at the top of this page. Where changes are significant, we will take reasonable steps to notify you directly.",
    ],
  },
  {
    heading: "Contact us",
    body: [
      `If you have questions about this policy, or you want to exercise any of your rights, contact us at ${siteConfig.contact.email}.`,
      `${siteConfig.legalName}, ${address.line1}, ${address.line2}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What we collect, why we collect it, and what you can do about it. Written to be read, not to be skipped."
      lastUpdated="16 July 2026"
      intro={`This policy explains how ${siteConfig.legalName} ("we", "us", "our") collects, uses and protects your personal information when you use this website or engage our services. It applies to this website and to enquiries and applications you send us through it.`}
      sections={sections}
    />
  );
}
