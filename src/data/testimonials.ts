import type { Testimonial } from "@/types";

/**
 * SAMPLE testimonials.
 *
 * These are placeholder quotes written in the voice of the kind of client the
 * company serves. The people and companies named here are fictional. Replace
 * each entry with a real, attributed quote once you have written permission
 * to publish it — keep the same shape and the section will render unchanged.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "They pushed back on half of what we asked for in the first workshop, and they were right to. The system we ended up with is simpler than the one we walked in wanting, and our field team actually uses it.",
    author: "Operations Director",
    role: "Operations Director",
    company: "Regional Microfinance Institution",
    initials: "OD",
  },
  {
    quote:
      "We had been told a rewrite would take eighteen months and stop everything else. They sequenced it into phases instead, and the first one paid for itself before the second one started.",
    author: "Chief Technology Officer",
    role: "Chief Technology Officer",
    company: "Multi-site Healthcare Group",
    initials: "CT",
  },
  {
    quote:
      "What stood out was the handover. Runbooks, documentation, and two weeks of pairing with our new hires. Most vendors make themselves hard to leave. They did the opposite.",
    author: "Head of Engineering",
    role: "Head of Engineering",
    company: "B2B SaaS Company",
    initials: "HE",
  },
];
