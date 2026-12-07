import { getHomepageContent } from "@/lib/homepage";

// Content editable from /admin/homepage → Content tab (see
// lib/homepage.ts's WhySection / DEFAULT_SECTIONS.why).
export default async function WhatYouSee() {
  const { sections } = await getHomepageContent();
  const s = sections.why;

  return (
    <section id="what-to-expect" className="py-20 sm:py-24 bg-white border-t border-stone-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-gold-700">
            {s.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-chichen-navy leading-[1.2] tracking-tight [text-wrap:balance]">
            {s.heading}
          </h2>
          <div className="mt-3.5 mb-1 h-[2.5px] w-10 rounded-full bg-chichen-gold" />
          <div
            className="rich-content mt-3 max-w-[62ch] text-base sm:text-[17px] text-stone-900/80 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: s.intro }}
          />
        </div>

        {/* Sample tour timeline + what-you'll-notice list — admin-editable */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-6 shadow-sm sm:p-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-chichen-navy">{s.timelineHeading}</h3>
            <ol className="mt-6 space-y-6 border-l-2 border-chichen-gold/40 pl-6">
              {s.timeline.map((row, i) => (
                <li key={row.time + i} className="relative">
                  <span aria-hidden="true" className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-chichen-gold ring-4 ring-chichen-gold/20" />
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-700 tabular-nums">{row.time}</span>
                  <p className="mt-1 text-[15px] sm:text-base font-semibold leading-snug text-chichen-navy">{row.step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-6 shadow-sm sm:p-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-chichen-navy">{s.learnHeading}</h3>
            <ul className="mt-4 divide-y divide-stone-200">
              {s.learn.map((item, i) => (
                <li key={i} className="flex items-start gap-3 py-3.5 text-[15px] sm:text-base leading-relaxed text-stone-900/85">
                  <svg viewBox="0 0 12 12" aria-hidden="true" className="mt-[0.45em] h-2.5 w-2.5 shrink-0 text-chichen-gold">
                    <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" fill="currentColor" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {s.note && <p className="mt-3 border-t border-stone-200 pt-4 text-sm text-stone-900/65">{s.note}</p>}
          </div>
        </div>

        {/* Optional 3rd list — boarding points / good-to-know facts */}
        {s.extraItems.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-chichen-navy">{s.extraHeading}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {s.extraItems.map((point, i) => (
                <div
                  key={point.name + i}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-colors duration-200 hover:border-chichen-gold sm:p-6"
                >
                  <p className="text-base font-bold text-gold-700">{point.name}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-stone-900/80">{point.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA banner */}
        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-chichen-navy p-8 text-white shadow-xl border border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base sm:text-lg font-bold text-white max-w-xl">{s.ctaText}</p>
          <a
            href={s.ctaHref}
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg bg-stone-50 px-6 text-sm font-bold text-stone-900 shadow-md transition-colors duration-200 hover:bg-white active:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 motion-reduce:transition-none"
          >
            {s.ctaButtonText}
          </a>
        </div>
      </div>
    </section>
  );
}
