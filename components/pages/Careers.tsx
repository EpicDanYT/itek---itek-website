import Image from "next/image";
import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Careers({ lang }: { lang: Lang }) {
  const t = dict[lang].careers;
  return (
    <section className="container-x grid items-center gap-10 py-16 md:grid-cols-2">
      <div className="text-lg">
        <h1 className="display text-5xl text-green sm:text-6xl">{t.title}</h1>
        <p className="lead mt-6 max-w-lg">{t.body}</p>
        <dl className="mt-8 grid gap-4">
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.call}</dt>
            <dd><a href={`tel:${site.phoneE164}`} className="font-semibold text-green">{site.phoneDisplay}</a></dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.email}</dt>
            <dd><a href={`mailto:${site.email}`} className="break-all font-semibold text-green">{site.email}</a></dd>
          </div>
        </dl>
      </div>
      <Image src="/food/careers-team.jpg" alt={t.photo} width={756} height={945} sizes="(max-width: 768px) 100vw, 50vw" className="mx-auto h-auto w-full max-w-md rounded-3xl" />
    </section>
  );
}
