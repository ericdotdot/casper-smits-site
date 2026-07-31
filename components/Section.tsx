import type { ReactNode } from "react";

/**
 * The page's structural unit: a hairline, a sticky rail label, and one column
 * of content. The rail label tells the reader where they are on a long single
 * page — it carries information, so it is not decoration.
 */
export function Section({
  id,
  label,
  children,
  divider = true,
}: {
  id: string;
  label: string;
  children: ReactNode;
  /** Set false for the first section after the hero. */
  divider?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <div className="wrap">
        {divider ? <hr className="border-0 border-t border-rule" /> : null}
        <div className="grid gap-y-10 py-20 md:py-24 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-x-14 lg:py-28 xl:grid-cols-[10rem_minmax(0,1fr)] xl:gap-x-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="label label-mark">{label}</p>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}

/**
 * A section heading with an editorial accent clause. The recurring
 * sans/serif-italic pair is the page's typographic signature.
 */
export function SectionHeading({
  id,
  lead,
  accent,
}: {
  id: string;
  lead: string;
  accent: string;
}) {
  return (
    <h2
      id={`${id}-heading`}
      className="max-w-[20ch] text-[clamp(1.75rem,1.05rem+2.7vw,2.875rem)]"
    >
      {lead} <span className="accent">{accent}</span>
    </h2>
  );
}
