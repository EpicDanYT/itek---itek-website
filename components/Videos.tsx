import { videos } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Videos({ lang }: { lang: Lang }) {
  const t = dict[lang].media;
  return (
    <section className="bg-green-deep py-20 text-white">
      <div className="container-x">
        <h2 className="display text-center text-5xl sm:text-6xl">{t.videos}</h2>
        <div className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
          {videos.map((v, i) => (
            <video key={v.src} src={v.src} poster={v.poster} aria-label={t.videoLabels[i]} controls playsInline preload="none" className="aspect-[9/16] w-full rounded-3xl bg-black object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}
