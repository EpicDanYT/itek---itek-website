import type { Metadata } from "next";
import SimpleForm from "@/components/SimpleForm";

// Hourly slots covering the widest opening window (8am to 10pm).
// The restaurant confirms the exact table time on WhatsApp, so this
// only needs to offer a reasonable, honest range, not live availability.
const timeSlots = [
  "8:00 am", "9:00 am", "10:00 am", "11:00 am",
  "12:00 pm", "1:00 pm", "2:00 pm", "3:00 pm", "4:00 pm",
  "5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm (last seating)",
];
import { site } from "@/content/site";
import Hours from "@/components/Hours";

export const metadata: Metadata = {
  title: "Book a table",
  description: `Reserve a table at Itek Itek, ${site.address.unit}, Kuala Lumpur. Family sets and large groups welcome.`,
};

export default function Book() {
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x py-12 sm:py-16">
          <h1 className="display text-6xl sm:text-8xl">Book a table</h1>
          <p className="lead mt-4 max-w-xl text-white/85">
            Send a request and the restaurant will confirm on WhatsApp. Large groups and family sets are welcome.
          </p>
          <p className="mt-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm text-white/80">
            Weekends open from 10am, so the earliest two time slots only apply Tuesday to Friday.
          </p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <SimpleForm
          subject="Itek Itek table booking"
          submitLabel="Request a table"
          successTitle="Request sent"
          successBody="The restaurant will confirm your table shortly. For same-day bookings, please call instead."
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true },
            { name: "date", label: "Date", type: "date", required: true },
            {
              name: "time",
              label: "Time",
              required: true,
              options: timeSlots,
            },
            {
              name: "people",
              label: "How many people",
              required: true,
              options: ["1 to 2", "3 to 4", "5 to 6", "7 to 10", "More than 10"],
            },
            { name: "notes", label: "Anything else", rows: 3, placeholder: "High chair, wheelchair access, birthday, whole duck ordered ahead." },
          ]}
        />

        <aside className="space-y-8 rounded-3xl bg-green-pale p-8">
          <div>
            <h2 className="display text-3xl text-green">Opening hours</h2>
            <Hours className="mt-3" />
          </div>
          <div>
            <h2 className="display text-3xl text-green">Good to know</h2>
            <ul className="mt-3 space-y-2 text-ink/75">
              <li>Whole ducks are best ordered a day ahead for large groups.</li>
              <li>Weekend family sets are available Saturday and Sunday.</li>
              <li>Same-day bookings are faster by phone.</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-green">WhatsApp</a>
            <a href={`tel:${site.phoneE164}`} className="btn-outline-green">{site.phoneDisplay}</a>
          </div>
        </aside>
      </div>
    </>
  );
}
