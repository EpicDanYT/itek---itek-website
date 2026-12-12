import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
          <h1 className="display max-w-4xl text-6xl sm:text-8xl">Two ducks. One table. Many stories.</h1>
          <p className="lead mt-4 max-w-xl text-white/85">
            Everything is better together.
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
        <p className="!mt-0">ITEK ITEK was born from a simple belief: everything is better together.</p>
        <p>In Malaysia, food has always been more than something we eat. It is how we gather. How families reconnect. How friendships grow. How different cultures meet around the same table.</p>
        <p>That spirit of togetherness inspired our name, ITEK ITEK. Two ducks, side by side. Because we believe Two Are Better Than One.</p>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl">
          <Image src={food.curryDuckBowl} alt="Roasted duck curry" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>

        <h2>Rooted in tradition. Made for Malaysia.</h2>
        <p>At the heart of ITEK ITEK is our roast duck, built upon a recipe and craft refined through years of experience.</p>
        <p>We respect the fundamentals that make a great roast duck: the preparation, the seasoning, the roasting process, the crispy skin and juicy, flavourful meat.</p>
        <p>But respecting tradition doesn&apos;t mean we stop creating. Malaysia has an incredible food culture shaped by different communities, flavours and generations. At ITEK ITEK, we want our roast duck to be part of that story. So we take something familiar and explore where else it can go.</p>
        <p>Our signature roast duck can be enjoyed in its classic form, but it also becomes the heart of dishes such as our Curry Roast Duck and Itik Gulai Lemak Cili Api, bringing our roast duck together with flavours Malaysians already know and love. Different inspirations. Different flavours. Still unmistakably ITEK ITEK.</p>

        <h2>Authentic at heart. Creative in spirit.</h2>
        <p>We don&apos;t believe innovation means forgetting where we came from. Our philosophy is simple: keep the soul of the recipe. Respect the ingredients. Then have the courage to create something new.</p>
        <p>Some dishes stay close to tradition. Others bring together flavours from different Malaysian food cultures. What connects them all is the same commitment: food that is thoughtfully prepared, full of character and made to be shared.</p>

        <h2>More than a roast duck restaurant</h2>
        <p>Our dream for ITEK ITEK is bigger than one restaurant. We want to build a Malaysian-born brand that brings people together, across families, friendships, workplaces and communities. A place where people from different backgrounds can sit around the same table, share good food and discover something together.</p>
        <p>And as ITEK ITEK grows, we hope to create opportunities for more people to grow with us: our team, our partners and the communities we serve. Because success means more when it is shared.</p>

        <h2>This is ITEK ITEK.</h2>
        <p>Two ducks represent something very simple to us:</p>
        <p className="font-semibold text-green">Don&apos;t journey alone.<br />Don&apos;t celebrate alone.<br />And definitely don&apos;t makan alone.</p>
        <p>Come with your family.<br />Bring your colleagues.<br />Call your makan geng.</p>
        <p>Share a duck. Share a table. Share a moment.</p>
        <p>Because at ITEK ITEK, Two Are Better Than One. Everything Is Better Together.</p>
        <p className="font-semibold text-green">LET&apos;S TAKE A QUACK! 🦆🦆</p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/menu/" className="btn-green">See the menu</Link>
          <a href={site.orderUrl} className="btn-outline-green">Order online</a>
        </div>
      </article>
    </>
  );
}
