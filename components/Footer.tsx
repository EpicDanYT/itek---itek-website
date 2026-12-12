import Image from "next/image";
import { site } from "@/content/site";
import Hours from "./Hours";
import HalalBadge from "./HalalBadge";
import { dict, type Lang } from "@/content/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang].footer;
  return (
    <footer className="bg-green-deep text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Image src="/brand/logo-horizontal-white.png" alt="Itek Itek" width={180} height={62} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs text-white/75">{t.blurb}</p>
          <HalalBadge lang={lang} className="mt-5" />
          <div className="mt-5 flex gap-4 text-sm font-semibold">
            <a href={site.social.instagram} className="underline-offset-4 hover:underline">Instagram</a>
            <a href={site.social.facebook} className="underline-offset-4 hover:underline">Facebook</a>
          </div>
        </div>
        <div>
          <h2 className="display text-2xl text-yolk">{t.find}</h2>
          <address className="mt-3 not-italic leading-relaxed text-white/85">
            {site.address.unit}<br />{site.address.street}<br />{site.address.city}
          </address>
          <a href={`tel:${site.phoneE164}`} className="mt-3 block font-semibold hover:text-yolk">{site.phoneDisplay}</a>
          <a href={site.mapsLink} className="mt-1 inline-block text-sm underline underline-offset-4 hover:text-yolk">{t.directions}</a>
        </div>
        <div>
          <h2 className="display text-2xl text-yolk">{t.hours}</h2>
          <Hours lang={lang} className="mt-3 text-white/85" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.legalName}. {t.certified}</span>
        </div>
      </div>
    </footer>
  );
}
