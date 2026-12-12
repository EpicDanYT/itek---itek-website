"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { menuPdf } from "@/content/site";
import { dict, href, htmlLang, langNames, langs, type Lang } from "@/content/i18n";

export default function Nav({ lang }: { lang: Lang }) {
  const t = dict[lang].nav;
  // The same page without its language prefix, so the switcher keeps the visitor where they are.
  const page = usePathname().replace(/^\/(ms|zh)(?=\/|$)/, "") || "/";
  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-paper/95 backdrop-blur">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-3 py-2 lg:h-16 lg:flex-nowrap lg:py-0">
        <a href={href(lang, "/")} aria-label="Itek Itek">
          <Image src="/brand/logo-horizontal-green.png" alt="Itek Itek" width={150} height={52} priority className="h-8 w-auto sm:h-11" />
        </a>
        <nav aria-label="Main" className="order-3 flex w-full flex-wrap justify-between gap-x-1.5 gap-y-1 whitespace-nowrap pt-2 text-[11px] min-[380px]:text-xs min-[440px]:text-sm font-semibold text-ink/80 lg:order-none lg:ml-auto lg:w-auto lg:flex-nowrap lg:gap-4 lg:pt-0 xl:gap-6">
          <a href={href(lang, "/") + "#story"} className="hover:text-green">{t.story}</a>
          <a href={href(lang, "/") + "#signatures"} className="hover:text-green">{t.signatures}</a>
          <a href={menuPdf} target="_blank" rel="noopener" className="hover:text-green">{t.menu}</a>
          <a href={href(lang, "/media/")} className="hover:text-green">{t.media}</a>
          <a href={href(lang, "/careers/")} className="hover:text-green">{t.careers}</a>
          <a href={href(lang, "/contact/")} className="hover:text-green">{t.contact}</a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <ul aria-label={t.language} className="flex text-xs font-semibold">
            {langs.map((l) => (
              <li key={l}>
                <a href={href(l, page)} lang={htmlLang[l]} aria-current={l === lang ? "true" : undefined} className={`block rounded-full px-2 py-1 ${l === lang ? "bg-green text-white" : "text-ink/70 hover:text-green"}`}>{langNames[l]}</a>
              </li>
            ))}
          </ul>
          <a href={href(lang, "/order/")} className="btn-yolk whitespace-nowrap !px-3 !py-2 !text-sm sm:!px-5">{t.order}</a>
        </div>
      </div>
    </header>
  );
}
