import Image from "next/image";
import { site, signaturePhotos, googleRating, menuPdf, bento } from "@/content/site";
import { dict, href, type Lang } from "@/content/i18n";
import Hours from "@/components/Hours";
import HalalBadge from "@/components/HalalBadge";
import Fire from "@/components/Fire";

export default function Home({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const order = href(lang, "/order/");
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <HalalBadge lang={lang} />
            <h1 className="display mt-6 text-6xl sm:text-7xl lg:text-8xl">{t.hero.title}</h1>
            <p className="lead mt-6 max-w-lg text-white/85">{t.hero.body}</p>
            <a href={order} className="btn-yolk mt-8">{t.nav.order}</a>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-5 flex w-fit items-center gap-2 text-sm font-semibold text-white/90 underline-offset-4 hover:underline">
              <span aria-hidden="true" className="text-base text-yolk">★</span>
              {t.reviews.rating.replace("{score}", googleRating)}
            </a>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image src="/food/roast-duck-charcoal.jpg" alt={t.hero.photo} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <Fire />
          </div>
        </div>
      </section>

      <section id="signatures" className="container-x scroll-mt-28 py-20 lg:scroll-mt-20">
        <h2 className="display text-5xl text-green sm:text-6xl">{t.signatures}</h2>
        <ul className="mt-10 grid gap-16">
          {t.dishes.map((dish, i) => (
            <li key={dish.name} className="grid items-start gap-6 md:grid-cols-2 md:gap-12">
              <div className={`relative aspect-square overflow-hidden rounded-3xl ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={signaturePhotos[i]} alt={dish.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                {i === 0 && <span className="absolute left-3 top-3 rounded-full bg-yolk px-3 py-1 text-sm font-bold text-ink">{t.popular}</span>}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green">{dish.name}</h3>
                <p className="mt-2 text-lg font-semibold">{dish.headline}</p>
                {dish.paragraphs.map((p) => <p key={p} className="mt-4 leading-relaxed text-ink/75">{p}</p>)}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={order} className="btn-green">{t.nav.order}</a>
          <a href={menuPdf} target="_blank" rel="noopener" className="btn-attn btn-outline-green">{t.fullMenu} <span aria-hidden="true" className="attn-arrow">→</span></a>
        </div>
      </section>

      <section id="bento" className="scroll-mt-28 border-t border-green/10 lg:scroll-mt-20">
        <div className="container-x grid items-center gap-10 py-20 md:grid-cols-2">
          <div>
            <h2 className="display text-5xl text-green sm:text-6xl">{t.bento.title}</h2>
            <p className="lead mt-6 max-w-lg">{t.bento.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/${bento.whatsapp}?text=${encodeURIComponent(t.bento.message)}`} className="btn-green">{t.bento.order}</a>
              <a href={bento.poster} target="_blank" rel="noopener" className="btn-attn btn-outline-green">{t.bento.view} <span aria-hidden="true" className="attn-arrow">→</span></a>
            </div>
            <p className="mt-4 font-semibold text-green">WhatsApp {bento.phoneDisplay}</p>
          </div>
          <a href={bento.poster} target="_blank" rel="noopener" className="mx-auto block w-full max-w-md">
            <Image src={bento.poster} alt={t.bento.alt} width={904} height={1280} sizes="(max-width: 768px) 100vw, 448px" className="h-auto w-full rounded-3xl" />
          </a>
          <ul className="grid gap-4 sm:grid-cols-3 md:col-span-2">
            {bento.photos.map((src, i) => (
              <li key={src} className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={src} alt={t.bento.photos[i]} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="story" className="scroll-mt-24 bg-green py-20 text-white lg:scroll-mt-16">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div className="text-lg leading-relaxed text-white/90 [&_p]:mt-5">
            <h2 className="display text-5xl sm:text-6xl">{t.story.title}</h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-yolk" />
            {/* Text between asterisks is shown in bold. */}
            {t.story.paragraphs.map((p) => <p key={p} className="whitespace-pre-line">{p.split("*").map((part, i) => (i % 2 ? <strong key={i} className="text-yolk">{part}</strong> : part))}</p>)}
          </div>
          <Image src="/food/interior.jpg" alt={t.story.photo} width={1280} height={960} sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full rounded-3xl" />
        </div>
      </section>

      <section id="visit" className="container-x grid scroll-mt-28 gap-10 py-20 md:grid-cols-2 lg:scroll-mt-20">
        <div>
          <h2 className="display text-5xl text-green sm:text-6xl">{t.visit.title}</h2>
          <address className="mt-6 not-italic text-lg leading-relaxed">
            {site.address.unit}<br />{site.address.street}<br />{site.address.city}
          </address>
          <Hours lang={lang} className="mt-6 text-lg" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-green">{t.visit.whatsapp}</a>
            <a href={site.mapsLink} className="btn-outline-green">{t.visit.directions}</a>
          </div>
        </div>
        <Image src="/food/storefront.jpg" alt={t.visit.photo} width={1400} height={1007} sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full self-start rounded-3xl" />
        <iframe
          title={t.visit.map}
          className="aspect-[4/3] w-full rounded-3xl border-0 md:col-span-2 md:aspect-auto md:h-[360px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
        />
      </section>
    </>
  );
}
