import Image from "next/image";
import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Careers({ lang }: { lang: Lang }) {
  const t = dict[lang].careers;
  return (
    <section className="container-x py-16">
      <div className="max-w-2xl text-lg">
        <h1 className="display text-5xl text-green sm:text-6xl">{t.title}</h1>
        <p className="lead mt-6">{t.body}</p>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`} className="btn-green mt-8">{t.apply}</a>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.email}</dt>
            <dd><a href={`mailto:${site.email}`} className="break-all font-semibold text-green">{site.email}</a></dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.call}</dt>
            <dd><a href={`tel:${site.phoneE164}`} className="font-semibold text-green">{site.phoneDisplay}</a></dd>
          </div>
        </dl>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <Image src="/food/careers-celebration.jpg" alt={t.teamPhoto} width={960} height={1200} sizes="(max-width: 640px) 100vw, 50vw" className="aspect-[4/5] w-full rounded-3xl object-cover" />
        <Image src="/food/careers-team.jpg" alt={t.photo} width={756} height={945} sizes="(max-width: 640px) 100vw, 50vw" className="aspect-[4/5] w-full rounded-3xl object-cover" />
      </div>

      <h2 className="display mt-20 text-4xl text-green sm:text-5xl">{t.valuesTitle}</h2>
      <p className="lead mt-4 max-w-2xl">{t.valuesIntro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.values.map((v) => (
          <li key={v.word} className="rounded-3xl bg-green p-6 text-white">
            <p aria-hidden="true" className="display text-6xl text-yolk">{v.word[0]}</p>
            <h3 className="mt-3 text-xl font-bold" lang="en">{v.word}</h3>
            <p className="mt-2 text-white/85">{v.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="display mt-20 text-4xl text-green sm:text-5xl">{t.whyTitle}</h2>
      <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {t.why.map((w) => (
          <li key={w.title}>
            <h3 className="text-xl font-bold">{w.title}</h3>
            <p className="mt-2 leading-relaxed text-ink/75">{w.text}</p>
          </li>
        ))}
      </ul>
      <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`} className="btn-green mt-10">{t.apply}</a>
    </section>
  );
}
