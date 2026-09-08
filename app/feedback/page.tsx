import type { Metadata } from "next";
import Image from "next/image";
import SimpleForm from "@/components/SimpleForm";
import { site, mascot } from "@/content/site";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Tell Itek Itek how the food and service were. Every message is read by the team.",
};

export default function Feedback() {
  return (
    <>
      <section className="relative overflow-x-clip bg-green text-white">
        <div className="container-x py-12 sm:py-16">
          <h1 className="display text-6xl sm:text-8xl">Feedback</h1>
          <p className="lead mt-4 max-w-xl text-white/85">
            Tell us how it was. Good or bad, the team reads every message.
          </p>
        </div>
        <Image src={mascot.banner} alt="" width={700} height={645} className="pointer-events-none absolute bottom-6 right-6 hidden h-24 w-auto sm:block" />
      </section>

      <div className="container-x grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <SimpleForm
          subject="Itek Itek feedback"
          submitLabel="Send feedback"
          successTitle="Thank you"
          successBody="The team will read this. If you asked for a reply, expect one shortly."
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "contact", label: "Phone or email", required: true },
            { name: "visit", label: "When did you visit", placeholder: "Today, last weekend, and so on" },
            {
              name: "rating",
              label: "How was it overall",
              required: true,
              options: ["Excellent", "Good", "Alright", "Not great", "Poor"],
            },
            {
              name: "about",
              label: "What is this about",
              required: true,
              options: ["The food", "The service", "The restaurant itself", "Takeaway or delivery", "Something else"],
            },
            { name: "message", label: "Tell us more", required: true, rows: 5, placeholder: "What went well, what did not, what we should fix." },
          ]}
        />

        <aside className="space-y-8 rounded-3xl bg-green-pale p-8">
          <div>
            <h2 className="display text-3xl text-green">Prefer to talk</h2>
            <p className="mt-3 text-ink/75">Call or WhatsApp the restaurant directly during opening hours.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`https://wa.me/${site.whatsapp}`} className="btn-green">WhatsApp</a>
              <a href={`tel:${site.phoneE164}`} className="btn-outline-green">{site.phoneDisplay}</a>
            </div>
          </div>
          <div>
            <h2 className="display text-3xl text-green">Something urgent</h2>
            <p className="mt-3 text-ink/75">
              If an order is wrong or missing, call rather than filling this in. It gets sorted faster.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
