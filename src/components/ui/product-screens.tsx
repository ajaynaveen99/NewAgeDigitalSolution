import type { ReactNode } from "react";
import { Check, CheckCircle2, Clock, Coins, Landmark, Printer, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Small, realistic app screens for products that don't have a demo video yet.
 * Pure HTML/Tailwind (sharp at any size, no download). Values are illustrative. No month names.
 * Each screen rises from the bottom of its container; the container should be
 * `relative overflow-hidden` with a fixed height.
 */

/* --------------------------------- Frames --------------------------------- */

function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "absolute bottom-0 left-1/2 w-[200px] -translate-x-1/2 translate-y-10 rounded-[2rem] bg-[#0b1028] p-[7px] shadow-[0_30px_50px_-20px_rgba(16,24,64,0.55)] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-y-7",
        className,
      )}
    >
      <div className="relative h-[300px] overflow-hidden rounded-[1.6rem] bg-white">
        <span className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0b1028]" />
        {children}
      </div>
    </div>
  );
}

function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="absolute bottom-0 left-1/2 w-[86%] max-w-[420px] -translate-x-1/2 translate-y-4 rounded-t-xl border border-b-0 border-paper-ink/10 bg-white shadow-[0_30px_50px_-24px_rgba(16,24,64,0.5)] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-y-1">
      <div className="flex items-center gap-2 border-b border-paper-ink/8 px-3 py-2">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 flex-1 truncate rounded-md bg-[#f1f4fa] px-2 py-0.5 text-[9px] text-subtle">{url}</span>
      </div>
      {children}
    </div>
  );
}

/* --------------------------------- Screens -------------------------------- */

function LendingScreen() {
  const steps = [
    { label: "KYC", done: true },
    { label: "eSign", done: true },
    { label: "Disbursed", done: false },
  ];
  return (
    <PhoneFrame>
      <div className="bg-[linear-gradient(140deg,#2f6bff,#5b46e6)] px-4 pt-8 pb-5 text-white">
        <p className="text-[10px] text-white/75">Hi Ramesh</p>
        <p className="mt-0.5 text-[11px] font-semibold">Your loan is approved</p>
        <p className="mt-3 font-display text-[26px] leading-none font-bold">₹50,000</p>
        <p className="mt-1.5 text-[10px] text-white/80">12 months · EMI ₹4,650</p>
      </div>
      <div className="px-4 pt-4">
        <div className="flex items-center">
          {steps.map((s, i) => (
            <div key={s.label} className="flex flex-1 items-center last:flex-none">
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full text-white",
                  s.done ? "bg-emerald-500" : "bg-brand-blue ring-4 ring-brand-blue/15",
                )}
              >
                {s.done ? <Check className="size-3" strokeWidth={3} /> : <span className="size-1.5 rounded-full bg-white" />}
              </span>
              {i < steps.length - 1 ? <span className="mx-1 h-0.5 flex-1 rounded bg-emerald-400" /> : null}
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[9px] font-medium text-muted">
          {steps.map((s) => (
            <span key={s.label}>{s.label}</span>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-paper-ink/8 p-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-muted">First EMI</span>
            <span className="font-semibold text-foreground">Scheduled</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10px]">
            <span className="text-muted">Repayment</span>
            <span className="font-semibold text-emerald-600">UPI AutoPay</span>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-brand-blue py-2 text-center text-[11px] font-semibold text-white">Set up AutoPay</div>
      </div>
    </PhoneFrame>
  );
}

function GoldLoanScreen() {
  const rows: [string, string][] = [
    ["Item", "Gold chain"],
    ["Gross weight", "18.6 g"],
    ["Purity", "22K (91.6%)"],
    ["Rate today", "₹12,000 / g"],
    ["Loan to value", "75%"],
  ];
  return (
    <BrowserFrame url="goldloan.app / pledges / GL-2041">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-semibold tracking-wider text-subtle uppercase">Pledge receipt</p>
            <p className="text-[13px] font-bold text-foreground">GL-2041 · Anita R.</p>
          </div>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-semibold text-amber-700">Pledged</span>
        </div>
        <div className="mt-3 flex gap-3">
          <div className="grid size-[72px] shrink-0 place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_30%,#fde68a,#f59e0b_60%,#b45309)] text-white shadow-inner">
            <Coins className="size-7" />
          </div>
          <dl className="flex-1 space-y-1">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between text-[10px]">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#fff7e6] px-3 py-2.5">
          <div>
            <p className="text-[9px] text-amber-800/80">Eligible amount</p>
            <p className="font-display text-[17px] leading-tight font-bold text-amber-900">₹1,67,400</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 text-[10px] font-semibold text-white">
            <Printer className="size-3" />
            Print receipt
          </span>
        </div>
        <div className="h-5" />
      </div>
    </BrowserFrame>
  );
}

function CoopBankingScreen() {
  const tiles = [
    { label: "Savings", value: "₹24,800", tone: "text-brand-blue" },
    { label: "Fixed deposit", value: "₹1,50,000", tone: "text-brand-violet" },
    { label: "Recurring", value: "₹36,000", tone: "text-[#0e9f9a]" },
  ];
  const entries = [
    { text: "Cash deposit", amount: "+₹5,000", credit: true },
    { text: "Loan EMI", amount: "−₹3,200", credit: false },
    { text: "Interest credit", amount: "+₹412", credit: true },
  ];
  return (
    <BrowserFrame url="coopbank.app / members / M-1024">
      <div className="p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-[linear-gradient(140deg,#2dd4bf,#0e9f9a)] text-[11px] font-bold text-white">
            SK
          </span>
          <div className="flex-1">
            <p className="text-[12px] font-bold text-foreground">S. Kavya</p>
            <p className="text-[9px] text-muted">Member M-1024 · Main branch</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
            <ShieldCheck className="size-3" />
            KYC done
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-lg bg-[#f4f7fd] px-2 py-1.5">
              <p className="text-[8.5px] text-muted">{t.label}</p>
              <p className={cn("text-[11.5px] font-bold", t.tone)}>{t.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[9px] font-semibold tracking-wider text-subtle uppercase">Passbook</p>
        <ul className="mt-1.5 divide-y divide-paper-ink/6">
          {entries.map((e) => (
            <li key={e.text} className="flex items-center justify-between py-1.5 text-[10px]">
              <span className="text-foreground">{e.text}</span>
              <span className={cn("font-semibold", e.credit ? "text-emerald-600" : "text-red-500")}>{e.amount}</span>
            </li>
          ))}
        </ul>
        <div className="h-4" />
      </div>
    </BrowserFrame>
  );
}

function FieldCollectionScreen() {
  const visits = [
    { name: "Ravi Kumar", amount: "₹2,500", status: "Paid", icon: CheckCircle2, tone: "text-emerald-600" },
    { name: "Meena S.", amount: "₹1,800", status: "Promise", icon: Clock, tone: "text-amber-600" },
    { name: "Anand R.", amount: "₹3,200", status: "Due", icon: Smartphone, tone: "text-brand-blue" },
  ];
  return (
    <PhoneFrame>
      <div className="bg-[linear-gradient(140deg,#0e9f9a,#059669)] px-4 pt-8 pb-4 text-white">
        <p className="text-[10px] text-white/80">Today&apos;s collection</p>
        <p className="mt-1 font-display text-[22px] leading-none font-bold">₹18,500</p>
        <p className="mt-1 text-[10px] text-white/80">collected of ₹25,000</p>
        <div className="mt-2.5 h-1.5 rounded-full bg-white/25">
          <div className="h-full w-[74%] rounded-full bg-white" />
        </div>
      </div>
      <ul className="space-y-1.5 px-3 pt-3">
        {visits.map((v) => (
          <li key={v.name} className="flex items-center justify-between rounded-xl border border-paper-ink/8 px-2.5 py-2">
            <span>
              <span className="block text-[10.5px] font-semibold text-foreground">{v.name}</span>
              <span className="block text-[9px] text-muted">{v.amount}</span>
            </span>
            <span className={cn("inline-flex items-center gap-1 text-[9.5px] font-semibold", v.tone)}>
              <v.icon className="size-3" />
              {v.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mx-3 mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#0e9f9a] py-2 text-[11px] font-semibold text-white">
        <QrCode className="size-3.5" />
        Collect payment
      </div>
    </PhoneFrame>
  );
}

/** Screen component for each product slug (products with a video don't need one). */
export const productScreens: Record<string, () => React.JSX.Element> = {
  "digital-lending-platform": LendingScreen,
  "gold-loan-management": GoldLoanScreen,
  "co-operative-banking-software": CoopBankingScreen,
  "field-collection-app": FieldCollectionScreen,
};

/** Fallback when a product has neither a video nor a designed screen. */
export function GenericScreen() {
  return (
    <BrowserFrame url="newage.app">
      <div className="grid h-40 place-items-center text-muted">
        <Landmark className="size-8" />
      </div>
    </BrowserFrame>
  );
}
