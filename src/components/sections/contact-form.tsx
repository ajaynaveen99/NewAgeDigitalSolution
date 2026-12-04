"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { cn } from "@/lib/utils";

export interface ContactOption {
  /** Matches ?product=<id> in the URL. */
  id: string;
  label: string;
  /** Full name used in the message. */
  name: string;
  icon: React.ReactNode;
}

const field = "bg-[#f7f9ff] text-base shadow-none focus-visible:bg-white";

/**
 * Writes the visitor's message and opens it in WhatsApp or their email app,
 * where they press send. No server or email service is needed.
 */
export function ContactForm({ options }: { options: ContactOption[] }) {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [opened, setOpened] = React.useState<"WhatsApp" | "email" | null>(null);

  // "Book a demo" and "Request a callback" links fill in part of the form.
  // Read after mount so the page stays static.
  React.useEffect(() => {
    const form = formRef.current;
    const params = new URLSearchParams(window.location.search);
    const option = form?.querySelector<HTMLInputElement>(`input[value="${CSS.escape(params.get("product") ?? "")}"]`);
    if (option) option.checked = true;
    const message = form?.querySelector("textarea");
    if (message && params.get("topic") === "callback") message.value = "Please call me back.";
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const need = options.find((o) => o.id === get("need"))?.name ?? "";
    const text = [`Name: ${get("name")}`, `Phone: ${get("phone")}`, `Need: ${need}`, get("message")].filter(Boolean).join("\n");
    const { whatsapp, email } = siteConfig.contact;

    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === "email") {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Enquiry: ${need}`)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
      setOpened("email");
    } else {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setOpened("WhatsApp");
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="rounded-3xl border border-paper-ink/8 bg-white p-5 shadow-[0_30px_70px_-40px_rgba(16,24,64,0.45)] sm:p-8"
    >
      <fieldset>
        <legend className="text-lg font-bold">What do you need?</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {options.map((option) => (
            <label
              key={option.id}
              className="relative flex cursor-pointer items-center gap-3 rounded-2xl border border-paper-ink/10 p-3 text-sm leading-tight font-semibold transition-colors hover:border-brand-blue/40 has-checked:border-brand-blue has-checked:bg-[#eef3ff] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-blue"
            >
              <input type="radio" name="need" value={option.id} required className="absolute bottom-0 left-1/2 size-px opacity-0" />
              {option.icon}
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" autoComplete="name" required className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="\+?[\d\s\-\(\)]{7,20}"
            title="Enter a valid phone number"
            className={field}
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="message">
            Message <span className="font-normal text-subtle">(optional)</span>
          </Label>
          <Textarea id="message" name="message" rows={3} maxLength={1000} className={cn(field, "min-h-24")} />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button type="submit" name="via" value="whatsapp" size="lg">
          <WhatsAppIcon />
          Send on WhatsApp
        </Button>
        <Button type="submit" name="via" value="email" variant="outline" size="lg">
          <Mail aria-hidden="true" />
          Send by email
        </Button>
      </div>

      <p role="status" className="mt-4 text-center text-sm text-muted">
        {opened ? (
          <span className="inline-flex items-start gap-2 font-medium text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
            Your message is ready in {opened === "email" ? "your email app" : "WhatsApp"}. Press send there.
          </span>
        ) : (
          <>
            See our{" "}
            <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-foreground">
              Privacy Policy
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
