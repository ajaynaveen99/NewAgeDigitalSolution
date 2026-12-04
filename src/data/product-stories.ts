import {
  BellRing,
  BookOpenCheck,
  Boxes,
  CalendarCheck,
  ClipboardCheck,
  FileSignature,
  HandCoins,
  Headset,
  IdCard,
  Landmark,
  MapPinned,
  Percent,
  PiggyBank,
  Printer,
  QrCode,
  Repeat,
  Scale,
  ScanFace,
  Settings2,
  ShieldCheck,
  Target,
  Users,
  Wallet,
  WifiOff,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Short, plain-words content for the product pages and the home showcase.
 * Every point is condensed from the full feature lists in data/products.ts.
 * Names and amounts inside `screen` are sample data. No month names.
 */

/** A small app screen drawn by components/ui/step-screen.tsx. */
export type StepScreenData =
  | { kind: "map"; title: string; note: string; done: string }
  | { kind: "chat"; ask: string; reply: string; done: string }
  | { kind: "checklist"; title: string; items: { label: string; status: string; done?: boolean }[] }
  | { kind: "receipt"; title: string; rows: [string, string][]; total: [string, string]; note?: string }
  | { kind: "form"; title: string; rows: [string, string][]; action: string }
  | { kind: "camera"; title: string; notes: string[] }
  | { kind: "success"; amount: string; text: string; note: string }
  | { kind: "scale"; weight: string; item: string }
  | { kind: "qr"; amount: string; text: string };

export interface ProductStory {
  /** Very short name. */
  label: string;
  /** One line that says what it does. */
  line: string;
  points: string[];
  theme: {
    /** Text and accent colour (readable on white). */
    color: string;
    /** Gradient for icon tiles. */
    tile: string;
    /** Soft background behind screens. */
    soft: string;
  };
  hosting: string;
  steps: { title: string; text: string; screen: StepScreenData }[];
  inside: { icon: LucideIcon; title: string; text: string }[];
  users: string[];
  worksWith: { label: string; slug?: string }[];
}

/** Display order: the product with a demo video first. */
export const productOrder = [
  "employee-productivity-suite",
  "digital-lending-platform",
  "gold-loan-management",
  "co-operative-banking-software",
  "field-collection-app",
];

export const productStories: Record<string, ProductStory> = {
  "employee-productivity-suite": {
    label: "HRMS",
    line: "Run HR, payroll and field teams from one app.",
    points: ["Attendance with GPS", "Indian payroll (PF, ESI, TDS)", "Mobile app for every employee"],
    theme: {
      color: "#6d28d9",
      tile: "from-[#a78bfa] to-[#6d28d9]",
      soft: "bg-[linear-gradient(160deg,#f6f2ff_0%,#e9e0ff_100%)]",
    },
    hosting: "Hosted in our cloud",
    steps: [
      {
        title: "Punch in",
        text: "Staff mark attendance from the phone, with location.",
        screen: { kind: "map", title: "Good morning, Asha", note: "Main branch", done: "Punched in" },
      },
      {
        title: "Apply for leave",
        text: "The manager approves it in seconds.",
        screen: { kind: "chat", ask: "Can I take leave?", reply: "Approved. Take care!", done: "Leave balance updated" },
      },
      {
        title: "Run payroll",
        text: "Salary, PF, ESI and TDS are worked out for you.",
        screen: {
          kind: "checklist",
          title: "Pay run",
          items: [
            { label: "Attendance", status: "Locked", done: true },
            { label: "PF, ESI, TDS", status: "Done", done: true },
            { label: "Payslips", status: "Ready" },
          ],
        },
      },
      {
        title: "Get the payslip",
        text: "Every employee sees it on their own phone.",
        screen: {
          kind: "receipt",
          title: "Payslip",
          rows: [
            ["Gross pay", "₹35,000"],
            ["PF", "− ₹1,800"],
            ["Professional tax", "− ₹200"],
          ],
          total: ["Net pay", "₹33,000"],
        },
      },
    ],
    inside: [
      { icon: IdCard, title: "Hiring to exit", text: "Records, onboarding and clearance." },
      { icon: Wallet, title: "Payroll", text: "Payslips and statutory reports." },
      { icon: Target, title: "Performance", text: "Goals, reviews and appraisals." },
      { icon: MapPinned, title: "Field teams", text: "Live location, visits and travel." },
      { icon: Headset, title: "Helpdesk", text: "Staff tickets, tracked to the end." },
      { icon: ClipboardCheck, title: "Internal audit", text: "Branch audits with photo proof." },
    ],
    users: ["NBFCs and lenders", "Companies with many branches", "Field teams", "HR and payroll teams"],
    worksWith: [
      { label: "Digital Lending", slug: "digital-lending-platform" },
      { label: "Co-operative Banking", slug: "co-operative-banking-software" },
      { label: "WhatsApp" },
      { label: "Google Workspace" },
    ],
  },

  "digital-lending-platform": {
    label: "Lending",
    line: "Borrowers apply, sign and repay on their phone.",
    points: ["Video KYC and eSign", "UPI AutoPay repayments", "Rules you change without code"],
    theme: {
      color: "#2457d6",
      tile: "from-[#4f8bff] to-[#2448d8]",
      soft: "bg-[linear-gradient(160deg,#eef3ff_0%,#dfe7ff_100%)]",
    },
    hosting: "Our cloud or your server",
    steps: [
      {
        title: "Apply",
        text: "The borrower applies in your own branded app.",
        screen: {
          kind: "form",
          title: "New loan",
          rows: [
            ["Mobile", "Verified"],
            ["PAN", "Verified"],
            ["Amount", "₹50,000"],
          ],
          action: "Check eligibility",
        },
      },
      {
        title: "Verify and sign",
        text: "Video KYC and eSign, with no branch visit.",
        screen: { kind: "camera", title: "Video KYC", notes: ["Face matched", "Agreement signed"] },
      },
      {
        title: "Get the money",
        text: "The loan goes straight to the bank account.",
        screen: { kind: "success", amount: "₹50,000", text: "Sent to bank", note: "Loan is active" },
      },
      {
        title: "Repay",
        text: "EMIs are collected by UPI AutoPay.",
        screen: {
          kind: "checklist",
          title: "EMI ₹4,650",
          items: [
            { label: "First EMI", status: "Paid", done: true },
            { label: "Second EMI", status: "Paid", done: true },
            { label: "Next EMI", status: "AutoPay on" },
          ],
        },
      },
    ],
    inside: [
      { icon: ScanFace, title: "KYC and bureau checks", text: "Aadhaar, PAN and credit score." },
      { icon: Workflow, title: "Rules and approvals", text: "Change them without a developer." },
      { icon: Users, title: "Partners and agents", text: "Each with its own area and products." },
      { icon: Landmark, title: "Loan accounts", text: "Built on the Apache Fineract core." },
      { icon: Repeat, title: "Collections", text: "AutoPay, reminders and overdue lists." },
      { icon: Headset, title: "Customer care", text: "Tickets, WhatsApp and AI help." },
    ],
    users: ["NBFCs", "Microfinance companies", "Lending partners", "Fintechs"],
    worksWith: [
      { label: "Field Collection", slug: "field-collection-app" },
      { label: "Credit bureaus" },
      { label: "UPI AutoPay" },
      { label: "WhatsApp" },
    ],
  },

  "gold-loan-management": {
    label: "Gold Loan",
    line: "Weigh, value and release gold loans without registers.",
    points: ["Weight, purity and eligible amount", "Interest by slab", "Top-ups and early closure"],
    theme: {
      color: "#b45309",
      tile: "from-[#fbbf24] to-[#d97706]",
      soft: "bg-[linear-gradient(160deg,#fff8ea_0%,#fdebc6_100%)]",
    },
    hosting: "Our cloud or your server",
    steps: [
      {
        title: "Weigh",
        text: "Record each ornament with its weight and carat.",
        screen: { kind: "scale", weight: "18.6 g", item: "Gold chain · 22K" },
      },
      {
        title: "Value",
        text: "Today's rate gives the eligible amount at once.",
        screen: {
          kind: "form",
          title: "Valuation",
          rows: [
            ["Rate today", "₹12,000 / g"],
            ["Loan to value", "75%"],
            ["Eligible", "₹1,67,400"],
          ],
          action: "Create loan",
        },
      },
      {
        title: "Sign and pay out",
        text: "Agreement, eSign and receipt at the counter.",
        screen: {
          kind: "receipt",
          title: "Pledge receipt",
          rows: [
            ["Loan no.", "GL-2041"],
            ["Agreement", "eSigned"],
            ["Locker", "B"],
          ],
          total: ["Paid out", "₹1,50,000"],
        },
      },
      {
        title: "Close and release",
        text: "Interest to the day, then the gold goes back.",
        screen: {
          kind: "checklist",
          title: "Loan GL-2041",
          items: [
            { label: "Interest", status: "Paid", done: true },
            { label: "Principal", status: "Paid", done: true },
            { label: "Gold", status: "Released", done: true },
          ],
        },
      },
    ],
    inside: [
      { icon: Scale, title: "Valuation", text: "The same rate at every counter." },
      { icon: Percent, title: "Interest slabs", text: "Set your own rates per scheme." },
      { icon: Boxes, title: "Gold stock", text: "Know which locker holds what." },
      { icon: FileSignature, title: "Documents", text: "Agreements, eSign and receipts." },
      { icon: HandCoins, title: "Co-lending", text: "Connect with partner NBFCs." },
      { icon: BookOpenCheck, title: "Accounts", text: "Day book, P&L and balance sheet." },
    ],
    users: ["Gold loan companies", "Pawn brokers", "Co-operative societies", "Jewellers"],
    worksWith: [
      { label: "Field Collection", slug: "field-collection-app" },
      { label: "Partner NBFCs" },
      { label: "eSign and Aadhaar" },
      { label: "SMS alerts" },
    ],
  },

  "co-operative-banking-software": {
    label: "Co-op Bank",
    line: "Core banking made simple for co-operative societies.",
    points: ["Members and share capital", "SB, FD, RD and pigmy", "Audit-ready reports"],
    theme: {
      color: "#0b7a77",
      tile: "from-[#2dd4bf] to-[#0e9f9a]",
      soft: "bg-[linear-gradient(160deg,#ecfbf8_0%,#d6f2ec_100%)]",
    },
    hosting: "Our cloud or your server",
    steps: [
      {
        title: "Add a member",
        text: "KYC, nominee and share capital in one place.",
        screen: {
          kind: "form",
          title: "New member",
          rows: [
            ["KYC", "Verified"],
            ["Nominee", "Added"],
            ["Share capital", "₹10,000"],
          ],
          action: "Save member",
        },
      },
      {
        title: "Open deposits",
        text: "Savings, fixed, recurring and pigmy.",
        screen: {
          kind: "receipt",
          title: "Member account",
          rows: [
            ["Savings", "₹48,000"],
            ["Fixed deposit", "₹2,00,000"],
            ["Pigmy", "₹18,000"],
          ],
          total: ["Total", "₹2,66,000"],
        },
      },
      {
        title: "Give loans",
        text: "Against deposits, gold or a guarantor.",
        screen: { kind: "success", amount: "₹75,000", text: "Loan approved", note: "Guarantor added" },
      },
      {
        title: "Close the books",
        text: "Interest and accounts are ready for the auditor.",
        screen: {
          kind: "checklist",
          title: "Day end",
          items: [
            { label: "Interest", status: "Posted", done: true },
            { label: "Cash", status: "Tallied", done: true },
            { label: "Trial balance", status: "Matched", done: true },
          ],
        },
      },
    ],
    inside: [
      { icon: Users, title: "Members", text: "Shares, KYC and nominees." },
      { icon: PiggyBank, title: "Deposits", text: "Every deposit type, with interest." },
      { icon: HandCoins, title: "Loans", text: "EMIs, overdues and notices." },
      { icon: Percent, title: "Dividend", text: "Worked out at year end." },
      { icon: BookOpenCheck, title: "Accounts and audit", text: "From day book to balance sheet." },
      { icon: BellRing, title: "Passbook and SMS", text: "Members always know their balance." },
    ],
    users: ["Credit societies", "Employee societies", "Multi-state societies", "Souharda societies"],
    worksWith: [
      { label: "Field Collection", slug: "field-collection-app" },
      { label: "HRMS and Payroll", slug: "employee-productivity-suite" },
      { label: "SMS alerts" },
      { label: "Passbook printers" },
    ],
  },

  "field-collection-app": {
    label: "Collections",
    line: "Agents collect on the phone and print receipts on the spot.",
    points: ["Works offline", "UPI QR and cash", "Bluetooth receipt printing"],
    theme: {
      color: "#047857",
      tile: "from-[#34d399] to-[#059669]",
      soft: "bg-[linear-gradient(160deg,#effcf5_0%,#d3f3e2_100%)]",
    },
    hosting: "Hosted in our cloud",
    steps: [
      {
        title: "See today's list",
        text: "Each agent knows who to visit.",
        screen: {
          kind: "checklist",
          title: "Today's visits",
          items: [
            { label: "Ravi K.", status: "Paid", done: true },
            { label: "Meena S.", status: "Next" },
            { label: "Anand R.", status: "Due" },
          ],
        },
      },
      {
        title: "Collect",
        text: "Cash, or a UPI QR made in the app.",
        screen: { kind: "qr", amount: "₹1,800", text: "Scan to pay" },
      },
      {
        title: "Give a receipt",
        text: "Printed on the spot, even with no signal.",
        screen: {
          kind: "receipt",
          title: "Receipt",
          rows: [
            ["Customer", "Ravi K."],
            ["Paid by", "Cash"],
          ],
          total: ["Amount", "₹2,500"],
          note: "Saved offline",
        },
      },
      {
        title: "Settle the cash",
        text: "The branch checks it against the system total.",
        screen: {
          kind: "form",
          title: "Day end",
          rows: [
            ["System total", "₹18,500"],
            ["Cash counted", "₹18,500"],
            ["Difference", "₹0"],
          ],
          action: "Close the day",
        },
      },
    ],
    inside: [
      { icon: WifiOff, title: "Works offline", text: "Up to two days without signal." },
      { icon: QrCode, title: "Cash and UPI", text: "One receipt for many accounts." },
      { icon: Printer, title: "Receipts", text: "Bluetooth print or PDF." },
      { icon: MapPinned, title: "Visit proof", text: "Every visit has its location." },
      { icon: CalendarCheck, title: "Promises to pay", text: "Follow-ups are never missed." },
      { icon: Settings2, title: "Head office view", text: "Reports, approvals and settings." },
    ],
    users: ["NBFC collection teams", "Microfinance teams", "Pigmy agents", "Daily finance businesses"],
    worksWith: [
      { label: "Digital Lending", slug: "digital-lending-platform" },
      { label: "Co-operative Banking", slug: "co-operative-banking-software" },
      { label: "HRMS and Payroll", slug: "employee-productivity-suite" },
      { label: "Bluetooth printers" },
    ],
  },
};

/** How our own products connect, as listed under `integrations` in data/products.ts. */
export const productLinks: { from: string; to: string; text: string; icon: LucideIcon }[] = [
  {
    from: "field-collection-app",
    to: "digital-lending-platform",
    text: "Field receipts appear in the loan account.",
    icon: Repeat,
  },
  {
    from: "field-collection-app",
    to: "co-operative-banking-software",
    text: "Pigmy and loan collections reach the ledger the same day.",
    icon: PiggyBank,
  },
  {
    from: "field-collection-app",
    to: "gold-loan-management",
    text: "Gold loan interest is collected in the field.",
    icon: HandCoins,
  },
  {
    from: "employee-productivity-suite",
    to: "co-operative-banking-software",
    text: "Staff attendance and payroll for your society.",
    icon: ShieldCheck,
  },
];
