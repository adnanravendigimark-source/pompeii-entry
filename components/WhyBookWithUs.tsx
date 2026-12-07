import type { ReactNode } from "react";
import { getHomepageContent } from "@/lib/homepage";

// "Why book with us", after the 21st "Feature Sections" (PrebuiltUI) layout:
// centred header, a row of cards with line icons, one card picked out with a
// gradient hairline border. Restyled with DESIGN.md tokens (Cormorant
// headings, volcanic olive band, ochre gold + Pompeian red accents); the
// component's own Poppins font and purple palette are not used.
//
// Content stays admin-editable (Homepage → Content → Highlights). Each card's
// emoji "icon" field picks a drawn line icon, so the admin control still works
// but the page no longer depends on how each device renders emoji.

type IconKey = "ticket" | "price" | "audio" | "cancel" | "default";

const EMOJI_TO_ICON: Record<string, IconKey> = {
  "🎫": "ticket",
  "🎟": "ticket",
  "🎟️": "ticket",
  "💶": "price",
  "💰": "price",
  "💵": "price",
  "💳": "price",
  "🎧": "audio",
  "🗣": "audio",
  "🗣️": "audio",
  "✅": "cancel",
  "📅": "cancel",
  "🗓": "cancel",
  "🗓️": "cancel",
};

function pickIcon(emoji: string, title: string): IconKey {
  const byEmoji = EMOJI_TO_ICON[(emoji || "").trim()];
  if (byEmoji) return byEmoji;
  const t = title.toLowerCase();
  if (t.includes("line") || t.includes("ticket")) return "ticket";
  if (t.includes("price") || t.includes("compar")) return "price";
  if (t.includes("guide") || t.includes("audio")) return "audio";
  if (t.includes("cancel") || t.includes("refund")) return "cancel";
  return "default";
}

const ICON_PATHS: Record<IconKey, ReactNode> = {
  // Ticket with a perforation
  ticket: (
    <>
      <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z" />
      <path d="M14 6.5v1.5M14 11v2M14 16v1.5" />
    </>
  ),
  // Euro coin
  price: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 8.6a4 4 0 1 0 0 6.8M7.5 10.75h5.5M7.5 13.25h5.5" />
    </>
  ),
  // Headphones
  audio: (
    <>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  // Calendar with a tick
  cancel: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="m9 14.5 2 2 4-4" />
    </>
  ),
  // Laurel-like leaf pair
  default: (
    <>
      <path d="M12 20V9" />
      <path d="M12 13c-3.5 0-5.5-2-6-5 3 0 5.5 1.5 6 5ZM12 13c3.5 0 5.5-2 6-5-3 0-5.5 1.5-6 5Z" />
    </>
  ),
};

function FeatureIcon({ kind }: { kind: IconKey }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9 text-gold-400"
      aria-hidden="true"
    >
      {ICON_PATHS[kind]}
    </svg>
  );
}

export default async function WhyBookWithUs() {
  const { sections } = await getHomepageContent();
  const s = sections.highlights;
  // The admin label and heading are often the same words; show the label only
  // when it adds something.
  const showLabel = !!s.eyebrow && s.eyebrow.trim().toLowerCase() !== (s.heading || "").trim().toLowerCase();

  return (
    <section
      aria-labelledby="why-book-heading"
      className="border-y border-stone-50/10 bg-stone-900 py-20 text-stone-50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          {showLabel && (
            <p className="mx-auto mb-4 w-max rounded-full border border-gold-400/40 bg-stone-50/5 px-5 py-1.5 text-sm font-medium text-gold-400">
              {s.eyebrow}
            </p>
          )}
          <h2
            id="why-book-heading"
            className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.1] text-stone-50 [text-wrap:balance]"
          >
            {s.heading}
          </h2>
          {s.subheading && (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-50/75 sm:text-lg">{s.subheading}</p>
          )}
        </div>

        {/* Cards */}
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-6">
          {s.cards.map((item, index) => {
            const highlighted = index === 0;
            return (
              <li
                key={item.title + index}
                className={`rounded-[17px] transition-transform duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  highlighted ? "bg-gradient-to-br from-gold-400 via-gold-500/60 to-emerald-700 p-px" : ""
                }`}
              >
                <div
                  className={`flex h-full flex-col gap-4 rounded-2xl p-6 sm:p-7 ${
                    highlighted ? "bg-stone-900" : "border border-stone-50/10 bg-stone-50/[0.04]"
                  }`}
                >
                  <FeatureIcon kind={pickIcon(item.icon, item.title)} />
                  <h3 className="font-display text-xl font-bold leading-snug text-stone-50 sm:text-[1.35rem]">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-stone-50/75">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
