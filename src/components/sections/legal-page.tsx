import { ProductHero } from "@/components/sections/product-hero";

export interface LegalSection {
  heading: string;
  /** Paragraphs, rendered in order. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
}

interface LegalPageProps {
  title: string;
  description: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

/**
 * Shared shell for the Privacy Policy and Terms pages: page hero, a sticky
 * table of contents on wide screens, and the numbered section body.
 */
export function LegalPage({
  title,
  description,
  lastUpdated,
  intro,
  sections,
}: LegalPageProps) {
  const slug = (heading: string) =>
    heading
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  return (
    <>
      <ProductHero breadcrumbs={[{ name: "Home", href: "/" }, { name: title }]} title={title} text={description}>
        <p className="mt-4 text-sm text-subtle">Last updated: {lastUpdated}</p>
      </ProductHero>

      <section className="relative pb-20 lg:pb-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* ---- Table of contents ---- */}
            <nav aria-label="On this page" className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-medium tracking-wide uppercase text-subtle">
                  On this page
                </p>
                <ol className="mt-4 space-y-1">
                  {sections.map((section, i) => (
                    <li key={section.heading}>
                      <a
                        href={`#${slug(section.heading)}`}
                        className="flex gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted transition-colors hover:bg-paper-ink/[0.04] hover:text-foreground"
                      >
                        <span className="font-mono text-xs text-subtle">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            {/* ---- Body ---- */}
            <div className="lg:col-span-9">
              <div className="glass rounded-xl2 p-6 sm:p-8 lg:p-10">
                <p className="text-base leading-relaxed text-muted">{intro}</p>

                <div className="mt-10 space-y-10">
                  {sections.map((section, i) => (
                    <section
                      key={section.heading}
                      id={slug(section.heading)}
                      className="scroll-mt-28"
                    >
                      <h2 className="flex items-baseline gap-3 text-xl font-semibold text-foreground sm:text-2xl">
                        <span className="font-mono text-sm text-brand-cyan">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {section.heading}
                      </h2>

                      <div className="mt-4 space-y-3.5">
                        {section.body.map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 40)}
                            className="text-sm leading-relaxed text-muted"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {section.list ? (
                        <ul className="mt-4 space-y-2">
                          {section.list.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1 shrink-0 rounded-full bg-brand-cyan/70"
                              />
                              <span className="text-sm leading-relaxed text-muted">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
