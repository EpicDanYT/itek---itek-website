import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Placeholder from "@/components/Placeholder";
import { site, mascot, food } from "@/content/site";

export const metadata: Metadata = {
  title: "Our story",
  description: "Itek Itek is a halal-certified roast duck restaurant at KL Gateway Mall, Kuala Lumpur, serving roast duck made for every Malaysian.",
};

export default function About() {
  return (
    <>
      <section className="relative overflow-x-clip bg-green text-white">
        <div className="container-x py-14 sm:py-20">
          <h1 className="display max-w-4xl text-6xl sm:text-8xl">A duck for all Malaysians</h1>
          <p className="lead mt-4 max-w-xl text-white/85">
            Halal roast duck, served daily at KL Gateway Mall.
          </p>
        </div>
        <Image
          src={mascot.paddling}
          alt=""
          width={700}
          height={505}
          className="pointer-events-none absolute bottom-6 right-6 hidden h-28 w-auto sm:block"
        />
      </section>

      <article className="container-x max-w-3xl py-16 text-lg leading-relaxed text-ink/85 [&_h2]:display [&_h2]:mt-14 [&_h2]:text-4xl [&_h2]:text-green [&_h2]:sm:text-5xl [&_p]:mt-5">
        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl">
          <Image src={food.curryDuckBowl} alt="Itek roasted duck curry" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>

        <h2>A roast duck restaurant at KL Gateway Mall</h2>
        <p>Itek Itek sits on the lower ground floor of KL Gateway Mall in Kampung Kerinchi, a few minutes from the LRT. The kitchen roasts fresh through the day, so the duck that reaches your table has not been sitting under a lamp waiting for you.</p>
        <p>The menu runs wider than duck alone. Hainan kampung chicken, wanton mee, chee cheong fun, nasi lemak and a full breakfast service from eight in the morning. Whatever brings you in, there is something on the table for everyone you came with.</p>

        <h2>Halal, properly</h2>
        <p>Roast duck is a dish many Malaysians grew up around but few could actually eat. Itek Itek exists to close that gap. Every supplier, from the noodles to the seasoning, is halal-certified, and the kitchen is run to halal standards throughout.</p>
        <p>The recipe did not change. Who gets to eat it did.</p>

        <h2>Muhibbah, at the table</h2>
        <p>A Chinese kitchen serving halal food, and proud of both halves of that sentence. Nasi lemak belongs to everyone. Banana leaf belongs to everyone. Roast duck should too. If you have been waiting to try it, this is the place, and you are welcome here.</p>

        <h2>Made for families</h2>
        <p>Weekend family sets are sized for the whole table. Breakfast runs from 8am on weekdays. Value sets get office workers fed and back on time. The company behind the brand, {site.legalName}, was formed to bring Itek Itek to more Malaysians without ever changing what lands on the plate.</p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/menu/" className="btn-green">See the menu</Link>
          <Link href="/takeaway/" className="btn-outline-green">Order takeaway</Link>
        </div>
      </article>
    </>
  );
}
