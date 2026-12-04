import {
  Coins,
  HandCoins,
  Landmark,
  Smartphone,
  Users,
} from "lucide-react";
import type { Product } from "@/types";

/**
 * Software products the company owns and sells. Drives the home showcase,
 * /products, every /products/[slug] page, the footer and the contact form.
 *
 * Feature lists are written from the products' own menus and modules. Where a
 * commercial fact is not yet decided (pricing, setup time) the copy says so
 * rather than inventing a number.
 */
export const products: Product[] = [
  {
    slug: "digital-lending-platform",
    name: "Digital Lending Platform",
    shortName: "Digital Lending",
    category: "Lending and NBFC",
    tagline:
      "A complete digital lending platform: borrower app with video KYC and eSign, a Fineract-based loan core and a back-office console for NBFCs and their business correspondents.",
    summary:
      "The platform takes a borrower from sign-up to disbursement on their phone and runs the loan from there. Mobile OTP login, PAN and credit bureau checks, Account Aggregator bank statements, video KYC, eSign and UPI AutoPay sit on top of an Apache Fineract core with a rules engine, configurable application workflows and region-wise products for every business correspondent you work with.",
    description:
      "Run your entire lending business from one platform. Borrowers apply, verify, sign and repay in your branded borrower app; your team manages products, rules, approvals, collections and accounting in the back-office console; and every business correspondent, region and agent is configured once and routed automatically. Built on Apache Fineract, so the loan book, accounting and reports are bank-grade from day one.",
    icon: HandCoins,
    platforms: ["Web", "Android", "iOS"],
    audience: [
      "NBFCs and digital lenders",
      "Business correspondents and lending partners",
      "Microfinance institutions and JLG lenders",
      "Fintechs launching a loan product",
    ],
    highlights: [
      "Borrower app: OTP login, PAN, bureau and Account Aggregator checks",
      "Video KYC with face detection, eSign and instant disbursement",
      "UPI AutoPay mandates and in-app repayment",
      "Business rules engine and configurable application workflows",
      "Multi-product, multi-partner with region and agent routing",
      "Apache Fineract core: loans, savings, deposits, GL accounting",
      "WhatsApp bot, AI customer support and complaint tickets",
      "Meta lead-ads integration and marketing campaigns",
      "Collection sheets, delinquency, EOD and MIS dashboards",
    ],
    modules: [
      {
        title: "Borrower app",
        description:
          "Onboarding with mobile OTP, PAN and basic details, eligibility check, product catalogue and loan preview, document upload, bank verification, My Loans, statements, AutoPay status and notifications.",
      },
      {
        title: "Verification and KYC",
        description:
          "Credit bureau pull, Account Aggregator bank-statement consent, Aadhaar and PAN checks, video KYC with face detection and review, and eSign of the loan agreement.",
      },
      {
        title: "Rules and workflows",
        description:
          "A versioned business rules engine for eligibility and pricing, and configurable stage-by-stage application workflows per partner and product, changed without a release.",
      },
      {
        title: "Partners, regions and agents",
        description:
          "Business correspondents with region and pincode coverage, region-wise product lists, agent connect and agent dashboards, partner metrics and organisation hierarchy imports.",
      },
      {
        title: "Loan core and accounting",
        description:
          "Apache Fineract loan products and accounts, savings and deposits, charges, collateral, delinquency, collection sheets, end-of-day, GL accounting and Pentaho reports.",
      },
      {
        title: "Repayments and mandates",
        description:
          "UPI AutoPay mandates through PhonePe with webhooks, in-app payments, IMPS payouts for disbursement and cheque register.",
      },
      {
        title: "Customer care",
        description:
          "Complaints and tickets, callback requests, FAQ and loan guide, WhatsApp bot and an AI assistant for customer support.",
      },
      {
        title: "Marketing and MIS",
        description:
          "Meta Ads lead capture, WhatsApp and push campaigns, collection summary, partner-wise MIS, pipeline dashboard and agent daily summary.",
      },
    ],
    deployment: [
      "Cloud hosted by us, or on your own servers",
      "Borrower app published under your brand on Google Play and the App Store",
      "Partner, product, rules and workflow setup done with you before launch",
      "Named support engineer and an annual maintenance contract",
    ],
    integrations: [
      "Field Collection App for field receipts",
      "Credit bureau, Account Aggregator, Aadhaar and PAN verification",
      "PhonePe UPI AutoPay and IMPS payouts",
      "WhatsApp Business, SMS and Firebase push",
      "Meta Ads lead forms",
    ],
    technologies: ["Apache Fineract", "Java 17", "Spring Boot", "MariaDB", "Flutter", "Angular"],
    faqs: [
      {
        question: "Can we set our own interest and penalty rules?",
        answer:
          "Yes. Schemes, slabs, grace days, penal interest and rebates are configured per loan product, and changes apply only to new loans unless you choose otherwise.",
      },
      {
        question: "Does it work with our field collection agents?",
        answer:
          "Yes. The Field Collection App connects directly, so receipts issued in the field appear in the lending platform the same minute, or as soon as the agent is back online.",
      },
      {
        question: "Can we run several loan products and partners on one setup?",
        answer:
          "Yes. Each business correspondent and loan product gets its own regions, pincodes, rules and workflow. Borrowers are routed to the right product and agent automatically.",
      },
      {
        question: "Can we migrate our existing loan book?",
        answer:
          "Yes. We import open loans from Excel or your previous system, reconcile every outstanding balance with you and only go live once the figures match.",
      },
      {
        question: "What does it cost?",
        answer:
          "Pricing depends on loan volume and the number of partners. Request a demo and we will quote for your setup.",
      },
    ],
    accent: "from-brand-blue/40 via-brand-violet/20 to-brand-cyan/25",
    preview: {
      title: "Lending · Application pipeline",
      status: "Live",
      stats: [
        { label: "Applications today", value: "214" },
        { label: "Disbursed", value: "₹38.4L", tone: "good" },
        { label: "Video KYC pending", value: "19", tone: "warn" },
        { label: "AutoPay active", value: "92%", tone: "accent" },
      ],
      columns: ["Applicant · stage", "Status"],
      rows: [
        { label: "Ramesh T.", detail: "₹75,000 · eSign complete", value: "Disbursing", tone: "accent" },
        { label: "S. Lakshmi", detail: "₹30,000 · video KYC", value: "In review", tone: "warn" },
        { label: "Kaveri Agro", detail: "₹2,00,000 · bureau + AA", value: "Eligible", tone: "good" },
      ],
    },
    featured: true,
  },

  {
    slug: "employee-productivity-suite",
    name: "Employee Productivity Suite",
    shortName: "Employee Productivity",
    category: "HRMS, payroll and field operations",
    tagline:
      "A white-label HRMS and workforce platform for companies with many branches and field staff: hiring to exit, GPS attendance, Indian payroll, tasks and an AI assistant.",
    summary:
      "One platform for the whole employee lifecycle and the daily operations of a branch network. Hiring and onboarding, GPS attendance with live location, leave, tasks, performance and appraisals, Indian payroll with PF, ESI, PT, LWF and TDS, offboarding with full and final settlement, plus helpdesk, internal audit, travel claims and office administration. A web app for HR and managers, a mobile app for every employee, and an AI assistant that only sees what the logged-in user is allowed to.",
    description:
      "The suite runs HR, payroll and field operations for organisations with large branch networks. It covers the full employee lifecycle, adds the field tools finance companies need — nearby customers, visit tracking, promise-to-pay follow-ups and overdue collections — and is configured per company without code: branding, terminology, modules, menus, approval workflows and templates are all set inside the app.",
    icon: Users,
    platforms: ["Web", "Android", "iOS"],
    audience: [
      "NBFCs, microfinance and co-operative lenders with field staff",
      "Companies with 10 to 500+ branches",
      "Organisations running Indian statutory payroll",
      "Any business that wants HR, tasks and helpdesk in one app",
    ],
    highlights: [
      "Nine modules, switched on per company",
      "GPS punch in and out with live location map",
      "Indian payroll: PF, ESI, PT, LWF, TDS, full and final",
      "Recruitment, onboarding and exit clearance",
      "Performance with KPA, KRA, KPI and appraisals",
      "Form-based tasks, trainings and announcements",
      "Helpdesk, internal audit and travel claims",
      "AI assistant with voice input",
      "White-label: your brand, name and app icon",
    ],
    modules: [
      {
        title: "HRMS",
        description:
          "Employee records, recruitment and interviews, GPS attendance and regularisation, leave and holidays, assets, policies with acknowledgement, whistleblower cases, resignation and exit clearance.",
      },
      {
        title: "Payroll",
        description:
          "Pay runs with attendance lock, LOP reversal, loans and advances, salary holds, tax declarations, EPF, ESI, professional tax, LWF and income tax, full and final settlement, payslips and 16 statutory and management reports.",
      },
      {
        title: "Performance and appraisals",
        description:
          "Performance cycles, designation mapping, KPA, KRA and KPI masters, goals and achievements, team reviews and appraisal workflows.",
      },
      {
        title: "Employee engagement",
        description:
          "Announcements, form-based tasks with reviews and transfers, trainings with tests, meetings, greetings, and travel plans, claims, approvals and settlement.",
      },
      {
        title: "Monitoring and field operations",
        description:
          "Today's status, live location, travel distance and productivity reports, customer visits, nearby customers on a map, promise-to-pay follow-ups, overdue EMI collections and branch end-of-day.",
      },
      {
        title: "Internal audit",
        description:
          "Audit plans, mobile audit execution with proof capture, findings and corrective actions, annexures and a template builder.",
      },
      {
        title: "Helpdesk",
        description:
          "Tickets, assignment and team queues, knowledge base, automation rules, notification templates and dashboards.",
      },
      {
        title: "MIS and administration",
        description:
          "Portfolio, collection and disbursement MIS, rent management, mail records, purchase orders, letterheads and IT assets, plus agent onboarding with Aadhaar KYC and background verification.",
      },
      {
        title: "Configuration centre",
        description:
          "Company setup and branding, menus, roles and permissions, approval workflows, letter, email, WhatsApp and notification templates, report builder and Google integration.",
      },
    ],
    deployment: [
      "Cloud hosted by us, one instance per company with your own domain",
      "Mobile app published under your company name and icon",
      "Data import for employees, salary structures and balances",
      "Training for HR, managers and field staff, then a named support engineer",
    ],
    integrations: [
      "Digital Lending Platform and Co-operative Banking Software for customer and collection data",
      "WhatsApp Business API for alerts and templates",
      "Firebase push notifications",
      "Google Workspace and email",
      "Excel import and export throughout",
    ],
    technologies: ["Java 17", "Spring Boot", "MySQL", "React", "TypeScript", "Flutter"],
    faqs: [
      {
        question: "Can we switch off modules we do not need?",
        answer:
          "Yes. Every module and menu is enabled per company from the configuration centre, and every screen is gated by permissions, so employees only see what applies to them.",
      },
      {
        question: "Does the mobile app carry our brand?",
        answer:
          "Yes. The suite is white-label. The app is built with your company name, icon and colours, and the web app uses your domain and branding.",
      },
      {
        question: "Is Indian statutory payroll fully covered?",
        answer:
          "Yes. EPF, ESI, professional tax by state, labour welfare fund, TDS with tax declarations and Form 16 documents, and full and final settlement are built in, with the related registers and reports.",
      },
      {
        question: "What can the AI assistant do?",
        answer:
          "Employees and managers ask questions in plain language or by voice, in English or Kannada, about attendance, leave, team status, policies and reports. It only answers from data the logged-in user is permitted to see.",
      },
    ],
    accent: "from-brand-violet/40 via-brand-blue/20 to-brand-cyan/20",
    video: {
      src: "/videos/employee-productivity-demo.mp4",
      poster: "/videos/employee-productivity-poster.jpg",
      title: "Employee Productivity Suite walkthrough",
    },
    preview: {
      title: "Workforce today · All branches",
      status: "1,284 in",
      stats: [
        { label: "Punched in", value: "1,284" },
        { label: "On leave", value: "47" },
        { label: "Tasks due", value: "212", tone: "warn" },
        { label: "Approvals", value: "36", tone: "accent" },
      ],
      columns: ["October pay run", "Status"],
      rows: [
        { label: "Attendance lock", detail: "All 38 branches", value: "Done", tone: "good" },
        { label: "LOP reversals", detail: "Pending manager review", value: "12", tone: "warn" },
        { label: "PF / ESI / PT", detail: "Computed for 1,412 employees", value: "Ready", tone: "good" },
        { label: "Payslips", detail: "Publish to mobile app", value: "Scheduled", tone: "accent" },
      ],
    },
    featured: true,
  },

  {
    slug: "gold-loan-management",
    name: "Gold Loan Management",
    shortName: "Gold Loan",
    category: "Gold loan and pawn broking",
    tagline:
      "Pledge, purity and valuation, interest slabs, renewals, release and auction — with packet tracking and daily rate updates.",
    summary:
      "Built for gold loan companies and pawn brokers. Record each pledge with purity, weight and photos, apply today's rate and your loan-to-value limit, calculate interest by slab, and manage renewals, part-release, closure and auction without a single register.",
    description:
      "Gold Loan Software replaces the pledge register, the interest book and the packet ledger with one system. Every ornament is photographed and weighed at the counter, the eligible amount is calculated from the day's rate, and the pledge receipt prints before the customer leaves.",
    icon: Coins,
    platforms: ["Web"],
    audience: [
      "Gold loan companies and NBFC gold loan branches",
      "Pawn brokers",
      "Co-operative societies lending against gold",
      "Jewellers offering loans against ornaments",
    ],
    highlights: [
      "Gold loan products with carat-wise pledge rates",
      "Pledge entry with ornament details, carat and net weight",
      "Interest rate charts and slabs per product",
      "Top-up, pre-closure and collateral release requests",
      "Stock register and stock movement for pledged gold",
      "Agreement generation, eSign and Aadhaar link",
      "Partner NBFC integration for co-lending",
      "Day book, balance sheet, P&L and bank reconciliation",
    ],
    modules: [
      {
        title: "Products and pledge rates",
        description:
          "Gold loan products with their own charges, loan-to-value and interest rate charts, and pledge rates maintained per product and carat so eligibility is the same at every counter.",
      },
      {
        title: "Pledge and valuation",
        description:
          "Ornaments recorded with carat, gross and net weight, the day's gold rate and pledge rate, with the eligible amount calculated automatically.",
      },
      {
        title: "Loan lifecycle",
        description:
          "Create, approve, disburse and close gold loans, with top-up requests, pre-closure requests, interest calculation and the repayment schedule.",
      },
      {
        title: "Collateral and stock",
        description:
          "Collateral allotments, a stock register of pledged gold and stock movement between branches, lockers and auction.",
      },
      {
        title: "Documents and verification",
        description:
          "Agreement and receipt generation, eSign, Aadhaar link and bank account verification, with denominations recorded on cash transactions.",
      },
      {
        title: "Partner integration",
        description:
          "Onboarding, sanction, disbursement and callback APIs for partner NBFCs and co-lenders, including bulk operations.",
      },
      {
        title: "Accounting and reports",
        description:
          "Fineract GL accounting with day book, balance sheet, profit and loss, bank reconciliation, pending-loan lists and emailed reports.",
      },
    ],
    deployment: [
      "Installed on your own server or hosted in our cloud",
      "Works branch by branch with head-office consolidation",
      "Migration of open pledges from registers or Excel",
      "Staff training and annual maintenance contract",
    ],
    integrations: [
      "Field Collection App for interest collection in the field",
      "Partner NBFC co-lending APIs",
      "eSign, Aadhaar and bank verification providers",
      "SMS notifications for due interest",
      "Receipt and agreement printing",
    ],
    technologies: ["Apache Fineract", "Java 17", "Spring Boot", "MariaDB", "Angular"],
    faqs: [
      {
        question: "Can we set our own rate per gram and loan-to-value limit?",
        answer:
          "Yes. The daily rate is entered or imported each morning, and the loan-to-value percentage is set per scheme and purity, so eligibility is calculated the same way at every counter.",
      },
      {
        question: "Does it handle top-ups and early closure?",
        answer:
          "Yes. Top-up and pre-closure requests are raised against the loan, approved by the branch and settled with the interest calculated to the day.",
      },
      {
        question: "Can we co-lend with a partner NBFC?",
        answer:
          "Yes. Partner integration APIs cover onboarding, sanction, disbursement and callbacks, so the partner's share is booked and reported automatically.",
      },
      {
        question: "What does it cost?",
        answer:
          "Pricing depends on branch count. Request a demo and we will quote for your setup.",
      },
    ],
    accent: "from-amber-400/35 via-brand-blue/15 to-brand-violet/20",
    preview: {
      title: "Gold Loan · New pledge GL-2041",
      status: "22K · today's rate",
      stats: [
        { label: "Items", value: "2" },
        { label: "Net weight", value: "42.0 g" },
        { label: "Eligible", value: "₹2,26,000", tone: "good" },
      ],
      columns: ["Ornament", "Net weight"],
      rows: [
        { label: "Chain, 22 carat", detail: "18.2 g gross · pledge rate applied", value: "17.9 g" },
        { label: "Bangle pair, 22 carat", detail: "24.6 g gross · pledge rate applied", value: "24.1 g" },
        { label: "Stock register", detail: "Branch locker B · allotted", value: "Recorded", tone: "accent" },
      ],
    },
  },

  {
    slug: "co-operative-banking-software",
    name: "Co-operative Banking Software",
    shortName: "Co-operative Banking",
    category: "Core banking for co-operative societies",
    tagline:
      "Members, share capital, SB, FD, RD and pigmy deposits, loans, dividends and audit reports for credit co-operative societies.",
    summary:
      "Core banking for credit co-operative societies, employee societies and multi-state co-operatives. Members, share capital, every deposit type, loans against deposits and surety, interest posting, dividends and the statutory reports your auditor asks for, in one system that works branch by branch.",
    description:
      "Co-operative Banking Software gives societies a proper core banking system without the cost of a bank's. Member onboarding, passbooks, deposits and loans are posted at the counter, interest runs on schedule, and the day book, trial balance and audit statements are ready at any time.",
    icon: Landmark,
    platforms: ["Web"],
    audience: [
      "Credit co-operative societies",
      "Employee and salary-earners' societies",
      "Multi-state co-operative societies",
      "Souharda and urban co-operative societies",
    ],
    highlights: [
      "Membership, share capital and nominee records",
      "SB, FD, RD, daily and pigmy deposits",
      "Loans against deposits, surety and gold",
      "Automatic interest posting and TDS",
      "Dividend calculation and distribution",
      "Day book, trial balance, balance sheet and audit reports",
      "Passbook printing and SMS alerts",
    ],
    modules: [
      {
        title: "Membership",
        description:
          "Member admission with KYC and nominee, share capital ledger, share transfer and refund, and membership certificates.",
      },
      {
        title: "Deposits",
        description:
          "Savings, current, fixed, recurring, daily and pigmy deposit products with interest rules, maturity, renewal and premature closure.",
      },
      {
        title: "Loans",
        description:
          "Personal, surety, deposit-backed and gold loans with EMI schedules, overdue tracking, guarantor liability and recovery notices.",
      },
      {
        title: "Interest and dividend",
        description:
          "Scheduled interest posting on deposits and loans, TDS handling, and year-end dividend calculation on share capital.",
      },
      {
        title: "Accounts and audit",
        description:
          "Day book, cash and bank books, general ledger, trial balance, profit and loss, balance sheet and the statutory audit statements.",
      },
      {
        title: "Branch operations",
        description:
          "Counter cash management, denomination tally, inter-branch transactions, passbook printing and end-of-day closing.",
      },
    ],
    deployment: [
      "Installed on the society's own server or hosted in our cloud",
      "Multi-branch with head-office consolidation",
      "Migration of member, deposit and loan balances from your current system",
      "Staff training, year-end support and an annual maintenance contract",
    ],
    integrations: [
      "Field Collection App for pigmy and loan collection agents",
      "Employee Productivity Suite for staff attendance and payroll",
      "SMS alerts for every transaction",
      "Passbook and receipt printers",
    ],
    technologies: ["Java", "Spring Boot", "MySQL", "Web"],
    faqs: [
      {
        question: "Can pigmy agents use a mobile app?",
        answer:
          "Yes. The Field Collection App lets agents collect daily and pigmy deposits in the field, print a receipt and sync to the society's ledger the same day.",
      },
      {
        question: "Does it produce the reports our auditor needs?",
        answer:
          "Yes. Day book, trial balance, receipts and payments, profit and loss, balance sheet, member and deposit registers and overdue statements are built in, and the report builder covers the rest.",
      },
      {
        question: "What does it cost?",
        answer:
          "Pricing depends on the number of branches and members. Request a demo and we will quote for your society.",
      },
    ],
    accent: "from-brand-cyan/40 via-brand-blue/20 to-brand-violet/15",
    preview: {
      title: "Co-Operative · Member 1042 passbook",
      status: "Active",
      stats: [
        { label: "Share capital", value: "₹10,000" },
        { label: "Savings (SB)", value: "₹48,250" },
        { label: "Loan outstanding", value: "₹62,400", tone: "warn" },
      ],
      columns: ["Account", "Balance"],
      rows: [
        { label: "Fixed deposit", detail: "8.5% · matures 14 Mar 2027", value: "₹2,00,000" },
        { label: "Recurring deposit", detail: "₹5,000 / month · 21 of 36", value: "₹1,05,000" },
        { label: "Pigmy", detail: "Agent 07 · daily ₹200", value: "₹18,400", tone: "good" },
      ],
    },
  },

  {
    slug: "field-collection-app",
    name: "Field Collection App",
    shortName: "Field Collection",
    category: "Field collections",
    tagline:
      "A collector app and collections workspace for loans, savings and recurring deposits: offline-first, receipts before network, UPI QR, Bluetooth printing and cash control.",
    summary:
      "Replace collection books with an agent app backed by a collections workspace. Agents see their worklist, collect cash or UPI by QR against one or many accounts in a single receipt, print it on a Bluetooth printer and keep working for two days without signal. Head office gets cash float, handover and day-end controls, promises to pay, reconciled reports and a no-code configuration of products and rules.",
    description:
      "The Field Collection App puts your collection agents on a phone instead of a book. Each agent sees their route and worklist for the day, records cash or UPI against the right accounts, issues a receipt before the network even responds, and settles cash at the branch against a system total — not a handwritten one. Available as a single-company app on your loan system, or as a multi-tenant collections platform serving many companies.",
    icon: Smartphone,
    platforms: ["Android", "iOS", "Web"],
    audience: [
      "NBFC and microfinance collection teams",
      "Co-operative societies with pigmy agents",
      "Daily finance and chit businesses",
      "Any business collecting recurring payments door to door",
    ],
    highlights: [
      "Collector app with the day's worklist and customer history",
      "Cash and UPI QR collection, one receipt across many accounts",
      "Bluetooth thermal and PDF receipts, issued before network",
      "Two days fully offline with zero-duplicate sync",
      "GPS visits with mock-location detection",
      "Visit outcomes and promises to pay",
      "Cash float, handover, banking and day-end close",
      "Loans, savings and recurring deposit collection",
      "Reconciled reports, dashboards and no-code configuration",
    ],
    modules: [
      {
        title: "Collector app",
        description:
          "Worklist for the day, assigned customers, repayment schedule and history, collection in a few taps, the agent's running total and disbursement and overdue stats.",
      },
      {
        title: "Receipts and payments",
        description:
          "Cash with denominations, UPI QR generated in the app, configurable payment methods, one receipt across several accounts, Bluetooth 58mm thermal printing and PDF sharing.",
      },
      {
        title: "Offline and sync",
        description:
          "A durable outbox keeps collections on the device for up to two days without signal and syncs them without duplicates the moment it returns.",
      },
      {
        title: "Field control",
        description:
          "GPS-stamped visits with mock-location detection, visit outcomes, promises to pay, collection rounds and device binding per collector.",
      },
      {
        title: "Cash management",
        description:
          "Cash float, handover between collector and branch, banking, shortages flagged for approval and end-of-day close.",
      },
      {
        title: "Products and ledger",
        description:
          "Loan schedule and allocation engines, savings and recurring deposit schedules with missed-contribution rules, penalties and an append-only ledger.",
      },
      {
        title: "Workspace and reports",
        description:
          "Web workspace for customers, loans, savings, approvals, imports and configuration, with nine ledger-reconciled reports, dashboards and a no-code report builder.",
      },
      {
        title: "Platform and integration",
        description:
          "Multi-tenant with organisation hierarchy and granular roles, scoped API keys, signed webhooks, spreadsheet import and double-entry accounting journal.",
      },
    ],
    deployment: [
      "Hosted in our cloud, app published under your company name",
      "Single-company edition on our Digital Lending Platform or any Fineract loan system, or the multi-tenant edition",
      "Agent training in one session",
      "Support by phone and WhatsApp with a named engineer",
    ],
    integrations: [
      "Digital Lending Platform and Apache Fineract loan systems",
      "Co-operative Banking Software deposits and loans",
      "Employee Productivity Suite for agent attendance and location",
      "Bluetooth thermal printers",
      "UPI QR payments and signed webhooks to other systems",
    ],
    technologies: ["Flutter", "Java 21", "Spring Boot", "MySQL", "Next.js"],
    faqs: [
      {
        question: "What happens when the agent has no signal?",
        answer:
          "Collections are saved on the phone and sent automatically when signal returns, for up to two days of work. The agent keeps issuing receipts, and head office sees the entries with their original time and location, never twice.",
      },
      {
        question: "Can we use it with software you did not build?",
        answer:
          "Yes. It connects to our Digital Lending Platform and Apache Fineract systems out of the box, and other systems through scoped API keys, signed webhooks or spreadsheet import and export.",
      },
      {
        question: "Does it collect savings as well as loans?",
        answer:
          "Yes. Daily and monthly savings, recurring deposits and loan EMIs can all be collected in one visit and one receipt.",
      },
      {
        question: "What does it cost?",
        answer:
          "Pricing is per agent per month. Request a demo and we will quote for your team.",
      },
    ],
    accent: "from-emerald-500/35 via-brand-cyan/20 to-brand-blue/20",
    preview: {
      title: "Collection app · Today's route",
      status: "Online",
      stats: [
        { label: "Collected", value: "₹14,300", tone: "good" },
        { label: "Pending", value: "11 of 38", tone: "warn" },
        { label: "Receipts sent", value: "27" },
      ],
      columns: ["Customer", "Status"],
      rows: [
        { label: "Kumar M.", detail: "A/c 2210 · daily ₹500", value: "Paid", tone: "good" },
        { label: "Devi S.", detail: "A/c 2214 · weekly ₹1,200", value: "Paid", tone: "good" },
        { label: "Ravi K.", detail: "A/c 2219 · daily ₹300", value: "Due", tone: "warn" },
        { label: "Fatima B.", detail: "A/c 2223 · pigmy ₹200", value: "Next" },
      ],
    },
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
