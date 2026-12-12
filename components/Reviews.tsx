import { site, reviews } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Reviews({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <section id="reviews" className="bg-green/5 py-20">
      <div className="container-x">
        <h2 className="display text-5xl text-green sm:text-6xl">{t.reviews.title}</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name}>
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="block h-full rounded-3xl border-2 border-green/15 bg-white p-6 hover:border-green">
                <p className="text-lg tracking-widest text-yolk" role="img" aria-label={t.reviews.stars}>★★★★★</p>
                <blockquote lang="en" className="mt-3 text-ink/80">&ldquo;{r.text}&rdquo;</blockquote>
                <p className="mt-4 font-bold text-green">{r.name}</p>
                <p className="text-sm text-ink/60 underline underline-offset-4">{t.reviews.link}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
