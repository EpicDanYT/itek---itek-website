import Image from "next/image";
import Link from "next/link";
import { site, mascot } from "@/content/site";
import { signatures } from "@/content/menu";
import Placeholder from "@/components/Placeholder";
import { food } from "@/content/site";
import Hours from "@/components/Hours";

const closes = Array.from(new Set(site.hours.map((h) => h.close)));
const openLine = closes.length === 1 ? `Open daily until ${closes[0]}` : "Open daily";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-x-clip bg-green text-white">
        <div className="container-x relative grid min-h-[78vh] items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="text-base font-semibold text-yolk sm:text-lg">Halal-certified · KL Gateway Mall</p>
            <h1 className="display mt-4 text-[17vw] sm:text-7xl md:text-[5.6rem] lg:text-[6.6rem]">
              Halal roast duck,<br />for everyone.
            </h1>
            <p className="lead mt-6 max-w-lg text-white/85">
              Crackling skin, tender meat, roasted fresh through the day. Find us on the lower ground floor of KL Gateway Mall.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/takeaway/" className="btn-yolk">Order takeaway</Link>
              <Link href="/menu/" className="btn-outline-white">See the menu</Link>
            </div>
            <p className="mt-6 text-sm text-white/70">{openLine} · <a href={site.mapsLink} className="underline underline-offset-4 hover:text-yolk">Get directions</a></p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-white/20 bg-green-deep">
              <Image src={food.hero} alt="Whole roast duck at Itek Itek" fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
            </div>
          </div>
          <Image
            src={mascot.highFive}
            alt=""
            width={700}
            height={461}
            className="pointer-events-none absolute bottom-6 left-6 hidden h-16 w-auto sm:h-20 lg:block"
          />
        </div>
      </section>

      {/* Signatures */}
      <section className="container-x py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-5xl text-green sm:text-6xl">What to order</h2>
          <Link href="/menu/" className="hidden font-semibold text-green underline-offset-4 hover:underline sm:block">Full menu</Link>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {signatures.map((sig) => {
            const photo = {
              "Roasted Duck": food.teochewDuckWhole,
              "Itek Roasted Duck Curry": food.curryDuckBowl,
              "Itek Signature Curry Chee Cheong Fun": food.curryCcf,
              "Nasi Lemak Gulai Itik": food.gulaiItikRice,
            }[sig.name];
            return (
              <li key={sig.name}>
                {photo ? (
                  <div className="relative aspect-square overflow-hidden rounded-3xl">
                    <Image src={photo} alt={sig.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
                  </div>
                ) : (
                  <Placeholder label={sig.name} className="aspect-square rounded-3xl" />
                )}
                <h3 className="mt-4 text-xl font-bold">{sig.name}</h3>
                <p className="mt-1 text-ink/70">{sig.desc}</p>
                <p className="mt-2 font-semibold text-green">{sig.price}</p>
              </li>
            );
          })}
        </ul>
        <Link href="/menu/" className="btn-outline-green mt-10 sm:hidden">Full menu</Link>
      </section>

      {/* Poster: dense food-forward band, mimics a printed menu poster */}
      <section className="bg-green-deep py-16 text-white sm:py-20">
        <div className="container-x">
          <p className="text-sm font-bold uppercase tracking-widest text-yolk">Today's spread</p>
          <h2 className="display mt-2 text-5xl sm:text-6xl">Everything worth ordering.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:row-span-2 sm:aspect-auto">
              <Image src={food.curryDuckPour} alt="Itek roasted duck curry" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-xl font-bold">Itek Roasted Duck Curry</p>
                <p className="text-white/80">from RM28</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={food.teochewDuckSliced} alt="Teochew braised duck" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-xl font-bold">Teochew Braised Duck</p>
                <p className="text-white/80">from RM24</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={food.valueSetC} alt="Single Value Set C" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-xl font-bold">Single Value Set C</p>
                <p className="text-white/80">RM24.80</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu/" className="btn-yolk">See the full menu</Link>
            <Link href="/takeaway/" className="btn-outline-white">Order takeaway</Link>
          </div>
        </div>
      </section>

      {/* Muhibbah band */}
      <section className="overflow-x-clip bg-yolk">
        <div className="container-x relative grid gap-10 py-20 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={food.teochewDuckWhole} alt="Roast duck at Itek Itek" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="relative pb-16 sm:pb-0">
            <Image
              src={mascot.duo}
              alt=""
              width={700}
              height={465}
              className="pointer-events-none absolute -bottom-4 right-0 hidden h-20 w-auto sm:-bottom-10 sm:h-24 lg:block"
            />
            <h2 className="display text-5xl text-green-deep sm:text-6xl">Chinese roast duck, made so every Malaysian can eat it</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Roast duck is a dish many Malaysians grew up around but few could actually eat. Itek Itek runs a fully halal kitchen at KL Gateway Mall, where the noodles, the seasoning and every supplier are halal-certified. The recipe did not change. Who gets to eat it did.
            </p>
            <Link href="/about/" className="btn-green mt-8">Read our story</Link>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="container-x grid gap-10 py-20 md:grid-cols-2">
        <div>
          <h2 className="display text-5xl text-green sm:text-6xl">Come by</h2>
          <address className="mt-6 not-italic text-lg leading-relaxed">
            {site.address.unit}<br />{site.address.street}<br />{site.address.city}
          </address>
          <Hours className="mt-6 text-lg" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-green">WhatsApp us</a>
            <Link href="/book/" className="btn-outline-green">Book a table</Link>
            <a href={site.mapsLink} className="btn-outline-green">Directions</a>
          </div>
        </div>
        <iframe
          title="Map to Itek Itek at KL Gateway Mall"
          className="aspect-[4/3] w-full rounded-3xl border-0 md:aspect-auto md:h-full md:min-h-[360px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
        />
      </section>
    </>
  );
}
