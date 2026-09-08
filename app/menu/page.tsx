import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { menu, type MenuItem } from "@/content/menu";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Menu", description: "Roast duck, curry roast duck, kampung chicken, wanton mee, nasi lemak, sets and drinks. Prices in RM." };

const rm = (v: number | string) => (typeof v === "number" ? v.toFixed(2).replace(/\.00$/, "") : v);
const Rec = () => (
  <span
    title="Chef's signature dish"
    className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-yolk/20 px-2 py-0.5 align-middle text-[11px] font-bold uppercase tracking-wide text-green"
  >
    <Image src="/brand/mark-green.png" alt="" width={14} height={14} className="h-3 w-auto" />
    Signature
  </span>
);

function Item({ it }: { it: MenuItem }) {
  return (
    <li className="py-3">
      <div className="flex items-baseline">
        <span className="font-semibold">{it.name}{it.rec && <> <Rec /></>}</span>
        {it.price !== undefined && <><span className="leader" /><span className="whitespace-nowrap font-semibold text-green">{rm(it.price)}</span></>}
      </div>
      {it.note && <p className="mt-0.5 max-w-prose text-sm text-ink/65">{it.note}</p>}
      {it.sizes && (
        <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {it.sizes.map((s) => (
            <span key={s.label} className="text-ink/70">{s.label} <b className="text-green">{rm(s.price)}</b></span>
          ))}
        </div>
      )}
    </li>
  );
}

export default function MenuPage() {
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x py-14 sm:py-20">
          <h1 className="display text-6xl sm:text-8xl">Menu</h1>
          <p className="lead mt-4 max-w-xl text-white/85">Prices in RM. <Rec /> marks the chef's picks. Whole ducks and chickens take about 15 minutes; call ahead and we'll have it ready.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/takeaway/" className="btn-yolk">Order takeaway</Link>
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-outline-white">WhatsApp</a>
            <a href={site.menuPdf} download className="btn-outline-white">Download menu PDF</a>
          </div>
        </div>
      </section>

      {/* Section jump links */}
      <nav aria-label="Menu sections" className="sticky top-16 z-30 border-b border-green/10 bg-paper/95 backdrop-blur">
        <div className="container-x flex gap-5 overflow-x-auto py-3 text-sm font-semibold text-ink/70 [scrollbar-width:none]">
          {menu.map((s) => <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap hover:text-green">{s.title}</a>)}
        </div>
      </nav>

      <div className="container-x grid gap-x-16 gap-y-14 py-14 md:grid-cols-2">
        {menu.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-32">
            <h2 className="display text-4xl text-green sm:text-5xl">{s.title}</h2>
            {s.blurb && <p className="mt-2 text-ink/70">{s.blurb}</p>}
            {s.layout === "drinks" ? (
              <ul className="mt-4 divide-y divide-ink/10">
                <li className="flex justify-end gap-8 pb-2 text-xs font-semibold text-ink/50"><span className="w-10 text-right">Hot</span><span className="w-10 text-right">Cold</span></li>
                {s.items.map((it) => (
                  <li key={it.name} className="flex items-baseline py-2.5">
                    <span className="font-semibold">{it.name}{it.rec && <> <Rec /></>}</span>
                    <span className="leader" />
                    <span className="flex gap-8 font-semibold text-green"><span className="w-10 text-right">{it.hot !== undefined ? rm(it.hot) : "–"}</span><span className="w-10 text-right">{it.cold !== undefined ? rm(it.cold) : "–"}</span></span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-4 divide-y divide-ink/10">{s.items.map((it) => <Item key={it.name} it={it} />)}</ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
