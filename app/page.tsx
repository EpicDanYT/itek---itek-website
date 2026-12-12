import Image from "next/image";
import { site, signatures, videos, reviews } from "@/content/site";
import Hours from "@/components/Hours";
import HalalBadge from "@/components/HalalBadge";

export default function Home() {
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <HalalBadge />
            <h1 className="display mt-6 text-6xl sm:text-7xl lg:text-8xl">Halal roast duck, for everyone.</h1>
            <p className="lead mt-6 max-w-lg text-white/85">
              We roast our duck fresh throughout the day using a recipe more than 30 years old. Each serving brings you crisp skin and succulent meat.
            </p>
            <a href="/order/" className="btn-yolk mt-8">Order online</a>
          </div>
          <div className="relative aspect-[554/390] overflow-hidden rounded-3xl">
            <Image src="/food/gulai-lemak-roast-duck.jpg" alt="Whole roast duck in gulai lemak cili api sauce" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="signatures" className="container-x scroll-mt-20 py-20">
        <h2 className="display text-5xl text-green sm:text-6xl">Our signatures</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {signatures.map((dish) => (
            <li key={dish.name}>
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <Image src={dish.photo} alt={dish.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
              </div>
              <h3 className="mt-4 text-xl font-bold">{dish.name}</h3>
              <p className="mt-1 text-ink/70">{dish.desc}</p>
            </li>
          ))}
        </ul>
        <a href="/order/" className="btn-green mt-10">Order online</a>
      </section>

      <section className="bg-green-deep py-20 text-white">
        <div className="container-x">
          <h2 className="display text-center text-5xl sm:text-6xl">Watch the reviews</h2>
          <div className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
            {videos.map((v) => (
              <video key={v.src} src={v.src} poster={v.poster} aria-label={v.label} controls playsInline preload="none" className="aspect-[9/16] w-full rounded-3xl bg-black object-cover" />
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="container-x py-20">
        <h2 className="display text-5xl text-green sm:text-6xl">What our guests say</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="rounded-3xl border-2 border-green/15 bg-white p-6">
              <p className="text-lg tracking-widest text-yolk" role="img" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-3 text-ink/80">&ldquo;{r.text}&rdquo;</blockquote>
              <p className="mt-4 font-bold text-green">{r.name}</p>
              <p className="text-sm text-ink/60">Google review</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="story" className="scroll-mt-16 bg-green py-20 text-white">
        <div className="container-x max-w-3xl text-lg leading-relaxed text-white/90 [&_p]:mt-5">
          <h2 className="display text-5xl sm:text-6xl">Our story</h2>
          <div className="mt-4 h-1.5 w-20 rounded-full bg-yolk" />
          <p>People often ask why we call our brand ITEK ITEK. We chose the name because we believe two are better than one. It describes two ducks walking side by side and reflects the family, friendship, teamwork, partnership and community that we value.</p>
          <p>Nobody needs to go through life alone. A good companion offers encouragement during tiring periods, gives support in moments of weakness and helps carry heavier responsibilities. We want ITEK ITEK to show that spirit in the way we work and serve.</p>
          <p>We also see food as a way to bring people together. A shared meal gives families and friends time to talk, strengthen their relationships and create memories around the table.</p>
          <p>Our vision is to build Malaysia&apos;s most trusted halal roast duck brand through authentic food, strong values and meaningful experiences. Our mission is to serve excellent halal roast duck, build a culture of teamwork and high standards, and create a business that benefits our customers, team members, partners and future generations.</p>
        </div>
      </section>

      <section id="visit" className="container-x grid scroll-mt-20 gap-10 py-20 md:grid-cols-2">
        <div>
          <h2 className="display text-5xl text-green sm:text-6xl">Visit us</h2>
          <address className="mt-6 not-italic text-lg leading-relaxed">
            {site.address.unit}<br />{site.address.street}<br />{site.address.city}
          </address>
          <Hours className="mt-6 text-lg" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-green">WhatsApp us</a>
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
