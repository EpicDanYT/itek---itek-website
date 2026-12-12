import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Order online",
  description: "You can order Itek Itek roast duck dishes online. We offer delivery and pick-up.",
};

export default function Order() {
  return (
    <>
      <div className="bg-green text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5">
          <h1 className="display text-4xl sm:text-5xl">Order online</h1>
          <a href={site.orderUrl} className="btn-yolk">Open full-screen e-shop</a>
        </div>
      </div>
      <iframe title="Itek Itek e-shop" src={site.orderUrl} allow="payment; geolocation" className="block h-[80vh] w-full border-0" />
    </>
  );
}
