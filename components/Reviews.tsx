import { site, reviews } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

// A row of review cards that drifts sideways. It pauses when a visitor hovers or touches it.
export default function Reviews({ lang }: { lang: Lang }) {
  const t = dict[lang].reviews;
  return (
    <section id="reviews" className="bg-green/5 py-20">
      <div className="container-x">
        <h2 className="display text-5xl text-green sm:text-6xl">{t.title}</h2>
      </div>
      <div className="marquee mt-10">
        <div className="marquee-track">
          {/* The second copy makes the loop seamless; screen readers and keyboards skip it. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={`flex shrink-0 gap-6 pr-6 ${copy ? "marquee-copy" : ""}`}>
              {reviews.map((r) => (
                <li key={r.name} className="w-72 shrink-0 sm:w-80">
                  <a href={site.mapsLink} tabIndex={copy ? -1 : undefined} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-3xl border-2 border-green/15 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-green hover:shadow-lg">
                    <p className="text-lg tracking-widest text-yolk" role="img" aria-label={t.stars}>★★★★★</p>
                    <blockquote lang="en" className="mt-3 flex-1 text-ink/80">&ldquo;{r.text}&rdquo;</blockquote>
                    <p className="mt-4 font-bold text-green">{r.name}</p>
                    <p className="mt-2 w-fit rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold text-ink/60">{t.link}</p>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
