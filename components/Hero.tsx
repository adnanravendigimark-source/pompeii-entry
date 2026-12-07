import Image from "next/image";
import SafeImage from "./SafeImage";
import { getHomepageContent } from "@/lib/homepage";

// Hero, "Excavated Fresco" direction (DESIGN.md), after the MotionSites
// "Mostar Guide" first frame: a giant place name set *behind* the landmark,
// with one short block of copy over the lower part of the photo.
//
// The depth effect needs a sky-free cut-out of the exact photo in use. We
// ship one for the default Forum + Vesuvius photo (public domain, Wikimedia
// file 48440863097). If the admin swaps the hero photo, the cut-out no longer
// matches, so it is dropped and the giant word simply sits on the photo.
const FOREGROUND_SOURCE_ID = "48440863097";
const FOREGROUND_SRC = "/images/pompeii-hero-foreground.webp";

// Both layers must crop identically or the cut-out drifts off the photo.
const PHOTO_FIT = "object-cover object-[50%_42%]";

export default async function Hero() {
  const content = await getHomepageContent();
  const heroImageSrc = content.heroImage || "/images/pompeii-hero.jpg";
  const hasForeground = heroImageSrc.includes(FOREGROUND_SOURCE_ID);

  // The giant word is the first word of the admin heading ("Pompeii").
  const placeName = (content.heroHeading || "Pompeii").trim().split(/\s+/)[0];
  const badges = content.sections.heroTrust?.badges ?? [];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[max(100svh,640px)] w-full flex-col justify-end overflow-hidden bg-stone-900 sm:h-[100svh] sm:max-h-[980px]"
    >
      {/* Layer 1: the full photo (sky, Vesuvius, Forum). LCP image. */}
      <SafeImage
        src={heroImageSrc}
        alt={content.heroImageAlt || "The Forum of Pompeii with Mount Vesuvius behind"}
        fill
        priority
        quality={85}
        sizes="100vw"
        className={`-z-30 ${PHOTO_FIT}`}
      />

      {/* Layer 2: the place name, set into the sky. Decorative: the real H1 is below. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[34%] -z-20 [@media(max-height:700px)]:top-[22%] select-none text-center font-display text-[clamp(5.25rem,min(24vw,34svh),17rem)] font-bold uppercase leading-[0.78] text-stone-900 sm:top-[30%] lg:top-[21%]"
      >
        {placeName}
      </p>

      {/* Layer 3: Vesuvius and the ruins, cut out, in front of the word. */}
      {hasForeground && (
        <Image
          src={FOREGROUND_SRC}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          quality={80}
          loading="eager"
          className={`pointer-events-none -z-10 ${PHOTO_FIT}`}
        />
      )}

      {/* Layer 4: a volcanic-olive wash so the copy reads on the pale forum floor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-stone-900/90 via-stone-900/60 via-50% to-transparent"
      />

      {/* Copy */}
      <div className="relative mx-auto w-full max-w-5xl px-4 pb-[calc(clamp(2.25rem,6vh,4.5rem)+4rem)] pt-[clamp(15rem,42svh,24rem)] text-center sm:px-8 sm:pb-[clamp(2.25rem,6vh,4.5rem)] sm:pt-0">
        {content.heroBadge && (
          <p className="text-sm text-stone-50/85 [@media(max-height:760px)]:hidden [text-shadow:var(--shadow-photo-text)] sm:text-base">{content.heroBadge.trim()}</p>
        )}

        <h1
          id="hero-heading"
          className="mx-auto mt-2 max-w-3xl font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.02] text-stone-50 [overflow-wrap:break-word] [text-wrap:balance]"
        >
          {content.heroHeading}
        </h1>

        <div
          className="mx-auto mt-4 max-w-[38rem] text-base leading-relaxed text-stone-50/90 [text-shadow:var(--shadow-photo-text)] sm:text-[1.0625rem] [&_a]:underline [&_strong]:font-semibold [&_strong]:text-stone-50"
          dangerouslySetInnerHTML={{ __html: content.heroSubheading }}
        />

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={content.heroCtaPrimaryHref || "#tours"}
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-stone-50 px-5 text-sm sm:px-7 font-bold text-stone-900 shadow-sm transition-colors duration-200 hover:bg-white active:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 motion-reduce:transition-none"
          >
            {content.heroCtaPrimaryText || "Explore tickets"}
          </a>
          {content.heroCtaSecondaryText && (
            <a
              href={content.heroCtaSecondaryHref || "#tours"}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-stone-50/60 px-5 text-sm sm:px-6 font-bold text-stone-50 transition-colors duration-200 hover:bg-stone-50/10 active:bg-stone-50/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 motion-reduce:transition-none"
            >
              {content.heroCtaSecondaryText}
            </a>
          )}
        </div>

        {badges.length > 0 && (
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2" aria-label="Why book here">
            {badges.map((badge, idx) => (
              <li
                key={badge.title + idx}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-stone-50/95 px-4 text-sm text-stone-900 shadow-sm"
              >
                <span className="font-semibold">{badge.title}</span>
                {badge.subtitle && <span className="hidden text-stone-900/70 lg:inline">{badge.subtitle}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
