import SafeImage from "./SafeImage";
import { getHomepageContent } from "@/lib/homepage";

// Must-See Ruins. Same content and two-column layout as before; the photo
// grid now leads with one wide image (the first admin image, the Forum) and
// sets the rest in a row beneath it, so the genuine Pompeii photos carry the
// section. Headings follow DESIGN.md (Cormorant, volcanic olive).

function ColumnIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M2 4.5 8 2l6 2.5M2.5 4.5h11M4 6v6M8 6v6M12 6v6M2 13.5h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function MustSeeRuins() {
  const { sections } = await getHomepageContent();
  const s = sections.mustSeeRuins;
  const [lead, ...rest] = s.images;

  return (
    <section id="must-see-ruins" className="scroll-mt-20 border-y border-stone-100 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-700">
            <ColumnIcon /> {s.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.5rem)] font-bold leading-[1.15] text-stone-900 [text-wrap:balance]">
            {s.heading}
          </h2>
          <div
            className="rich-content mt-4 max-w-[62ch] text-base leading-relaxed text-stone-900/85 sm:text-[17px]"
            dangerouslySetInnerHTML={{ __html: s.body }}
          />
          <ul className="mt-7 space-y-3.5">
            {s.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] leading-snug text-stone-900 sm:text-base">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maya-emerald text-white"
                >
                  <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                    <path d="M2.5 6.5 5 9l4.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <a
            href={s.ctaHref}
            className="mt-9 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-maya-emerald px-6 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors duration-200 hover:bg-maya-emerald/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 motion-reduce:transition-none"
          >
            {s.ctaButtonText}
          </a>
        </div>

        {lead && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
            {[lead, ...rest].map((img, i) => {
              const isLead = i === 0;
              return (
                <figure
                  key={img.label + i}
                  className={`group relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 shadow-md ${
                    isLead
                      ? "col-span-2 h-56 sm:col-span-6 sm:h-72 lg:h-80"
                      : "col-span-1 h-36 sm:col-span-2 sm:h-44 max-sm:[&:nth-child(even):last-child]:col-span-2"
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={75}
                    sizes={isLead ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 210px, (min-width: 640px) 33vw, 50vw"}
                    className={`object-cover ${isLead ? "object-[50%_68%]" : ""} transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <figcaption
                    className={`absolute bottom-3 left-3 right-3 font-semibold leading-tight text-white drop-shadow ${
                      isLead ? "font-display text-xl sm:text-2xl" : "text-sm"
                    }`}
                  >
                    {img.label}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
