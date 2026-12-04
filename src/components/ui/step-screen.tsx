import { Check, MapPin, QrCode, UserRound } from "lucide-react";
import type { StepScreenData } from "@/data/product-stories";
import { cn } from "@/lib/utils";

/**
 * Small app screen for one step of a product's "How it works". Each `kind` is
 * a different piece of UI (map, chat, receipt, scale…) filled from
 * data/product-stories.ts. Decorative: the step's own text says what happens.
 */
export function StepScreen({ data, color }: { data: StepScreenData; color: string }) {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[14.5rem] overflow-hidden rounded-2xl bg-white text-foreground shadow-[0_24px_44px_-24px_rgba(16,24,64,0.5)] ring-1 ring-paper-ink/6 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-1.5"
    >
      <Body data={data} color={color} />
    </div>
  );
}

function Tick({ color, className }: { color: string; className?: string }) {
  return (
    <span
      className={cn("grid size-4 shrink-0 place-items-center rounded-full text-white", className)}
      style={{ backgroundColor: color }}
    >
      <Check className="size-2.5" strokeWidth={4} />
    </span>
  );
}

function Title({ children, color }: { children: string; color: string }) {
  return (
    <p className="border-b border-paper-ink/6 px-4 py-3 text-[13px] font-bold" style={{ color }}>
      {children}
    </p>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return rows.map(([k, v]) => (
    <div key={k} className="flex justify-between gap-3 text-xs">
      <span className="text-muted">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  ));
}

function Body({ data, color }: { data: StepScreenData; color: string }) {
  switch (data.kind) {
    case "map":
      return (
        <>
          <p className="px-4 pt-3 pb-2 text-[13px] font-bold">{data.title}</p>
          <div className="relative grid h-24 place-items-center bg-[#eaf0f7] [background-image:linear-gradient(35deg,transparent_46%,#fff_46%,#fff_54%,transparent_54%),linear-gradient(-55deg,transparent_47%,#fff_47%,#fff_53%,transparent_53%)] [background-size:72px_72px]">
            <span className="absolute size-16 rounded-full opacity-20" style={{ backgroundColor: color }} />
            <MapPin className="relative size-8 fill-white" style={{ color }} />
          </div>
          <div className="px-4 py-3">
            <p className="text-xs text-muted">{data.note}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold">
              <Tick color={color} />
              {data.done}
            </p>
          </div>
        </>
      );

    case "chat":
      return (
        <div className="space-y-2.5 p-4 text-xs">
          <p className="w-fit rounded-2xl rounded-bl-sm bg-[#eef1f8] px-3 py-2.5">{data.ask}</p>
          <p className="ml-auto w-fit rounded-2xl rounded-br-sm px-3 py-2.5 text-white" style={{ backgroundColor: color }}>
            {data.reply}
          </p>
          <p className="flex items-center gap-1.5 pt-1 font-semibold">
            <Tick color={color} />
            {data.done}
          </p>
        </div>
      );

    case "checklist":
      return (
        <>
          <Title color={color}>{data.title}</Title>
          <ul className="space-y-3 px-4 py-3.5">
            {data.items.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-xs">
                {item.done ? (
                  <Tick color={color} />
                ) : (
                  <span className="size-4 shrink-0 rounded-full border-2 border-paper-ink/15" />
                )}
                <span className="flex-1 font-medium">{item.label}</span>
                <span className={item.done ? "font-semibold" : "text-muted"} style={item.done ? { color } : undefined}>
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </>
      );

    case "receipt":
      return (
        <>
          <Title color={color}>{data.title}</Title>
          <div className="space-y-2.5 px-4 py-3.5">
            <Rows rows={data.rows} />
          </div>
          <div className="mx-4 flex items-baseline justify-between border-t-2 border-dashed border-paper-ink/15 py-3">
            <span className="text-xs font-semibold">{data.total[0]}</span>
            <span className="font-display text-base font-bold" style={{ color }}>
              {data.total[1]}
            </span>
          </div>
          {data.note ? (
            <p className="flex items-center gap-1.5 px-4 pb-3.5 text-xs font-semibold">
              <Tick color={color} />
              {data.note}
            </p>
          ) : null}
        </>
      );

    case "form":
      return (
        <>
          <Title color={color}>{data.title}</Title>
          <div className="space-y-2.5 px-4 pt-3.5">
            <Rows rows={data.rows} />
          </div>
          <p className="m-4 rounded-lg py-2 text-center text-xs font-semibold text-white" style={{ backgroundColor: color }}>
            {data.action}
          </p>
        </>
      );

    case "camera":
      return (
        <>
          <div className="relative grid h-28 place-items-center bg-[#10162f] text-white">
            <span className="absolute left-4 top-3 text-[13px] font-bold">{data.title}</span>
            <span className="mt-5 grid size-[4.5rem] place-items-center rounded-full border-2 border-dashed border-white/70">
              <UserRound className="size-9" strokeWidth={1.6} />
            </span>
          </div>
          <div className="space-y-2 px-4 py-3">
            {data.notes.map((note) => (
              <p key={note} className="flex items-center gap-1.5 text-xs font-semibold">
                <Tick color={color} />
                {note}
              </p>
            ))}
          </div>
        </>
      );

    case "success":
      return (
        <div className="flex flex-col items-center px-4 py-6 text-center">
          <span className="grid size-12 place-items-center rounded-full text-white" style={{ backgroundColor: color }}>
            <Check className="size-6" strokeWidth={3} />
          </span>
          <p className="mt-3 font-display text-2xl font-bold">{data.amount}</p>
          <p className="text-[13px] font-semibold">{data.text}</p>
          <p className="mt-1 text-xs text-muted">{data.note}</p>
        </div>
      );

    case "scale":
      return (
        <div className="px-4 py-5 text-center">
          <span className="mx-auto block h-8 w-16 rounded-[50%] border-[6px] border-[#f0b429] bg-[#fff6dc]" />
          <span className="mx-auto mt-1.5 block h-2 w-32 rounded-full bg-[#c9d2e3]" />
          <span className="mx-auto block h-3 w-6 bg-[#dde3ef]" />
          <p className="mx-auto w-40 rounded-xl bg-[#10162f] py-2.5 font-mono text-xl font-bold text-[#8df0b5]">{data.weight}</p>
          <p className="mt-3 text-xs font-semibold">{data.item}</p>
        </div>
      );

    case "qr":
      return (
        <div className="flex flex-col items-center px-4 py-5 text-center">
          <p className="font-display text-xl font-bold">{data.amount}</p>
          <QrCode className="mt-2 size-24" strokeWidth={1.5} style={{ color }} />
          <p className="mt-2 text-xs font-semibold text-muted">{data.text}</p>
        </div>
      );
  }
}
