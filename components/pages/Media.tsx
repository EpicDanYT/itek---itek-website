import Videos from "@/components/Videos";
import Reviews from "@/components/Reviews";
import { press, videos, promos } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Media({ lang }: { lang: Lang }) {
  const t = dict[lang].media;
  return (
    <>
      <section className="container-x py-16">
        <h1 className="display text-5xl text-green sm:text-6xl">{t.title}</h1>
        <ul className="mt-10 grid max-w-3xl gap-6">
          {press.map((item, i) => (
            <li key={item.url} className="rounded-3xl border-2 border-green/15 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold text-ink/60">{item.outlet} · {t.press[i].date}</p>
              <h2 lang="en" className="mt-2 text-2xl font-bold text-green">{item.title}</h2>
              <p className="mt-3 text-ink/75">{t.press[i].summary}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-outline-green mt-6">{t.read}</a>
            </li>
          ))}
        </ul>
      </section>
      <Videos title={t.videos} items={videos} labels={t.videoLabels} className="bg-green-deep text-white" />
      <Reviews lang={lang} />
      <Videos title={t.promos} items={promos} labels={t.promoLabels} className="bg-green text-white" />
    </>
  );
}
