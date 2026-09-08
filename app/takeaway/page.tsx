import type { Metadata } from "next";
import TakeawayFlow from "@/components/TakeawayFlow";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Order takeaway",
  description: `Order roast duck, chicken, rice and noodles from Itek Itek for pick up at ${site.address.unit} or delivery to your address.`,
};

export default function Takeaway() {
  return (
    <>
      <section className="bg-green text-white">
        <div className="container-x py-12 sm:py-16">
          <h1 className="display text-6xl sm:text-8xl">Takeaway</h1>
          <p className="lead mt-4 max-w-xl text-white/85">
            Pick your food, choose pick up or delivery, and send the order through on WhatsApp.
          </p>
        </div>
      </section>

      <div className="container-x py-12 sm:py-16">
        <TakeawayFlow />
      </div>
    </>
  );
}
