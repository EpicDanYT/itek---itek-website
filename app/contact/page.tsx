import type { Metadata } from "next";
import { site } from "@/content/site";
import Hours from "@/components/Hours";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Message Itek Itek on WhatsApp, call us or visit us at KL Gateway Mall, Kuala Lumpur.",
};

const enquiries = [
  { label: "General question", message: "Hello Itek Itek, I have a question." },
  { label: "Share feedback", message: "Hello Itek Itek, I would like to share some feedback." },
  { label: "Media and partnerships", message: "Hello Itek Itek, I have a media or partnership enquiry." },
];

export default function Contact() {
  return (
    <>
      <section className="bg-green py-16 text-white">
        <div className="container-x">
          <h1 className="display text-5xl sm:text-6xl">Contact us</h1>
          <p className="lead mt-4 max-w-xl text-white/85">Choose a topic below to send us a message on WhatsApp.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {enquiries.map((e) => (
              <a key={e.label} href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(e.message)}`} className="btn-yolk">{e.label}</a>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 md:grid-cols-2">
        <div className="text-lg">
          <h2 className="display text-4xl text-green">Visit or call</h2>
          <address className="mt-5 not-italic leading-relaxed">
            {site.address.unit}<br />{site.address.street}<br />{site.address.city}
          </address>
          <a href={`tel:${site.phoneE164}`} className="mt-4 block font-semibold text-green">{site.phoneDisplay}</a>
          <Hours className="mt-6" />
          <div className="mt-6 flex gap-4 text-base font-semibold text-green">
            <a href={site.social.instagram} className="underline underline-offset-4">Instagram</a>
            <a href={site.social.facebook} className="underline underline-offset-4">Facebook</a>
          </div>
          <a href={site.mapsLink} className="btn-outline-green mt-8">Directions</a>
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
