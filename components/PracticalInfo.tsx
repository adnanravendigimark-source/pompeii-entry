import type { ReactNode } from "react";
import { getHomepageContent } from "@/lib/homepage";

// Content editable from /admin/homepage → Content tab (see
// lib/homepage.ts's PracticalSection / DEFAULT_SECTIONS.practical).
//
// Same three cards as before. Emoji icons are now drawn line icons, text is
// at reading size, and the hours are a label/value list so long values (the
// closing-days note) wrap cleanly instead of sitting right-aligned in a table.

function CardIcon({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "gold" }) {
  return (
    <div
      className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${
        tone === "gold" ? "bg-gold-500/10 text-gold-700" : "bg-stone-100 text-stone-900"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        {children}
      </svg>
    </div>
  );
}

export default async function PracticalInfo() {
  const { sections } = await getHomepageContent();
  const s = sections.practical;

  return (
    <section id="practical" aria-labelledby="practical-heading" className="scroll-mt-20 border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
      {/* The cards carry their own headings; this keeps the outline correct for
          screen readers and search engines without adding visible copy. */}
      <h2 id="practical-heading" className="sr-only">
        Practical information
      </h2>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-8 lg:grid-cols-[repeat(3,minmax(0,1fr))]">
        {/* Hours */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
          <CardIcon>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </CardIcon>
          <h3 className="font-display text-xl font-bold leading-snug text-stone-900 sm:text-[1.4rem]">{s.hoursHeading}</h3>
          <dl className="mt-4 divide-y divide-stone-100">
            {s.hours.map((row, i) => (
              <div key={row.range + i} className="py-3">
                <dt className="text-sm text-stone-900/65">{row.range}</dt>
                <dd className="mt-0.5 text-base font-semibold leading-snug text-stone-900 tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
          {s.hoursNote && <p className="mt-3 text-sm text-stone-900/65">{s.hoursNote}</p>}
        </div>

        {/* Location */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
          <CardIcon>
            <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </CardIcon>
          <h3 className="font-display text-xl font-bold leading-snug text-stone-900 sm:text-[1.4rem]">{s.addressHeading}</h3>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-stone-900/85">{s.address}</p>
          {s.metro && (
            <p className="mt-4 flex items-start gap-2 border-t border-stone-100 pt-4 text-sm font-semibold leading-relaxed text-gold-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
                <rect x="5" y="3.5" width="14" height="13" rx="3" />
                <path d="M5 11h14M9 20.5l-2 1M15 20.5l2 1M9 14h.01M15 14h.01" />
              </svg>
              <span>{s.metro}</span>
            </p>
          )}
        </div>

        {/* Best time */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
          <CardIcon tone="gold">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
          </CardIcon>
          <h3 className="font-display text-xl font-bold leading-snug text-stone-900 sm:text-[1.4rem]">{s.bestTimeHeading}</h3>
          <div
            className="rich-content mt-4 text-base leading-relaxed text-stone-900/85"
            dangerouslySetInnerHTML={{ __html: s.bestTimeBody }}
          />
        </div>
      </div>
    </section>
  );
}
