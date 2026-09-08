import type { Metadata } from "next";
import { site } from "@/content/site";
import Hours from "@/components/Hours";

export const metadata: Metadata = { title: "Find us", description: `Itek Itek at ${site.address.unit}, Kuala Lumpur. Opening hours, phone, WhatsApp and directions.` };

export default function Contact() {
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x py-14 sm:py-20">
          <h1 className="display text-6xl sm:text-8xl">Find us</h1>
          <p className="lead mt-4 max-w-xl text-white/85">Lower ground floor, KL Gateway Mall, Kampung Kerinchi. Next to the LRT.</p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="display text-4xl text-green">Address</h2>
            <address className="mt-3 not-italic text-lg leading-relaxed">
              {site.address.unit}<br />{site.address.street}<br />{site.address.city}<br />{site.address.region}
            </address>
            <a href={site.mapsLink} className="btn-outline-green mt-4">Open in Google Maps</a>
          </div>
          <div>
            <h2 className="display text-4xl text-green">Opening hours</h2>
            <Hours className="mt-3 text-lg" />
          </div>
          <div>
            <h2 className="display text-4xl text-green">Order or ask</h2>
            <p className="mt-3 text-ink/75">Whole ducks and family sets are best ordered ahead. Call or WhatsApp and we'll have it ready.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`tel:${site.phoneE164}`} className="btn-green">Call {site.phoneDisplay}</a>
              <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Itek Itek, I'd like to place an order.")}`} className="btn-yolk">WhatsApp us</a>
            </div>
            <div className="mt-6 flex gap-5 text-sm font-semibold text-green">
              <a href={site.social.instagram} className="underline-offset-4 hover:underline">Instagram</a>
              <a href={site.social.facebook} className="underline-offset-4 hover:underline">Facebook</a>
            </div>
          </div>
        </div>
        <iframe
          title="Map to Itek Itek at KL Gateway Mall"
          className="aspect-[4/3] w-full rounded-3xl border-0 md:aspect-auto md:min-h-[520px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
        />
      </div>
    </>
  );
}
