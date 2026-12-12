import Image from "next/image";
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
        <ul className="mt-10 grid gap-8">
          {press.map((item, i) => (
            <li key={item.url} className="grid overflow-hidden rounded-3xl border-2 border-green/15 bg-white md:grid-cols-2">
              <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[360px]">
                <Image src={item.photo} alt="" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col items-start justify-center p-6 sm:p-10">
                <p className="rounded-full bg-yolk px-3 py-1 text-sm font-bold text-ink">{item.outlet} · {t.press[i].date}</p>
                <h2 lang="en" className="mt-4 text-2xl font-bold leading-snug text-green sm:text-3xl">{item.title}</h2>
                <p className="mt-4 leading-relaxed text-ink/75">{t.press[i].summary}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-attn btn-green mt-6">{t.read} <span aria-hidden="true" className="attn-arrow">→</span></a>
              </div>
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
