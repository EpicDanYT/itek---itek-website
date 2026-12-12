import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Order({ lang }: { lang: Lang }) {
  const t = dict[lang].order;
  return (
    <>
      <div className="bg-green text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5">
          <h1 className="display text-4xl sm:text-5xl">{t.title}</h1>
          <a href={site.orderUrl} className="btn-yolk">{t.open}</a>
        </div>
      </div>
      <iframe title={t.frame} src={site.orderUrl} allow="payment; geolocation" className="block h-[80vh] w-full border-0" />
    </>
  );
}
