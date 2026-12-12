import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Order online",
  description: "Order roast duck, chicken, rice and noodles from Itek Itek online.",
};

export default function Takeaway() {
  return (
    <section className="bg-green text-white">
      <div className="container-x py-14 sm:py-20">
        <h1 className="display text-6xl sm:text-8xl">Order online</h1>
        <p className="lead mt-4 max-w-xl text-white/85">Order your Itek Itek favourites on our online ordering page.</p>
        <a href={site.orderUrl} className="btn-yolk mt-8">Start your order</a>
      </div>
    </section>
  );
}
