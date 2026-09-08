"use client";

import { useState } from "react";
import Image from "next/image";
import { site, mascot } from "@/content/site";
import { menu } from "@/content/menu";

type Step = "order" | "method" | "details" | "done";
type Method = "pickup" | "delivery" | null;
type CartItem = { name: string; price: number; qty: number };

const DELIVERY_FEE = 8;

// Flatten menu into orderable items with a single numeric price.
const orderable = menu
  .filter((s) => ["duck", "chicken", "rice", "noodles", "sets", "sides"].includes(s.id))
  .map((s) => ({
    id: s.id,
    title: s.title,
    items: s.items
      .map((it) => {
        if (typeof it.price === "number") return { name: it.name, price: it.price };
        if (typeof it.price === "string") {
          const n = parseFloat(it.price);
          return isNaN(n) ? null : { name: it.name, price: n };
        }
        if (it.sizes?.length) {
          const half = it.sizes.find((z) => z.label === "Half") ?? it.sizes[0];
          const n = parseFloat(String(half.price));
          return isNaN(n) ? null : { name: `${it.name} (${half.label})`, price: n };
        }
        return null;
      })
      .filter(Boolean) as { name: string; price: number }[],
  }))
  .filter((s) => s.items.length > 0);

const field =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 focus:border-green focus:outline-none focus:ring-2 focus:ring-green/15";
const labelCls = "block text-sm font-semibold text-ink mb-2";

export default function TakeawayFlow() {
  const [step, setStep] = useState<Step>("order");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [method, setMethod] = useState<Method>(null);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const fee = method === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  function add(name: string, price: number) {
    setCart((c) => {
      const found = c.find((i) => i.name === name);
      if (found) return c.map((i) => (i.name === name ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { name, price, qty: 1 }];
    });
  }

  function change(name: string, delta: number) {
    setCart((c) =>
      c.map((i) => (i.name === name ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  }

  function submitDetails(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const lines = cart.map((i) => `${i.qty} x ${i.name} — RM${(i.price * i.qty).toFixed(2)}`).join("\n");
    const body =
      `Takeaway order\n\n${lines}\n\nSubtotal: RM${subtotal.toFixed(2)}` +
      (method === "delivery" ? `\nDelivery: RM${fee.toFixed(2)}` : "") +
      `\nTotal: RM${total.toFixed(2)}\n\nMethod: ${method === "delivery" ? "Delivery" : "Pick up"}\n` +
      `Name: ${data.name}\nPhone: ${data.phone}\n` +
      (method === "delivery" ? `Address: ${data.address}\n` : "") +
      (data.notes ? `Notes: ${data.notes}\n` : "");

    window.location.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;
    setStep("done");
  }

  const stepIndex = { order: 0, method: 1, details: 2, done: 3 }[step];

  return (
    <div>
      {/* Progress */}
      <ol className="mb-10 flex items-center gap-2 text-sm sm:gap-4">
        {["Choose food", "Pick up or delivery", "Your details"].map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${
                i <= stepIndex ? "bg-green text-white" : "bg-green-pale text-green/50"
              }`}
            >
              {i + 1}
            </span>
            <span className={`hidden font-semibold sm:block ${i <= stepIndex ? "text-ink" : "text-ink/40"}`}>{s}</span>
            {i < 2 && <span className="h-px flex-1 bg-ink/15" />}
          </li>
        ))}
      </ol>

      {/* STEP 1 — choose food */}
      {step === "order" && (
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="space-y-10">
            {orderable.map((section) => (
              <section key={section.id}>
                <h2 className="display text-3xl text-green">{section.title}</h2>
                <ul className="mt-4 divide-y divide-ink/10">
                  {section.items.map((it) => (
                    <li key={it.name} className="flex items-center justify-between gap-4 py-3">
                      <span className="font-medium">{it.name}</span>
                      <span className="flex items-center gap-4">
                        <span className="whitespace-nowrap font-semibold text-green">RM{it.price.toFixed(2)}</span>
                        <button
                          type="button"
                          onClick={() => add(it.name, it.price)}
                          className="rounded-full bg-yolk px-4 py-1.5 text-sm font-bold text-ink hover:bg-[#f7a300]"
                        >
                          Add
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Cart */}
          <aside className="sticky top-24 rounded-2xl border border-ink/10 bg-green-pale p-6">
            <h2 className="display text-2xl text-green">Your order</h2>
            {cart.length === 0 ? (
              <p className="mt-3 text-sm text-ink/60">Nothing added yet. Tap Add on anything you want.</p>
            ) : (
              <>
                <ul className="mt-4 space-y-3">
                  {cart.map((i) => (
                    <li key={i.name} className="flex items-start justify-between gap-3 text-sm">
                      <span className="flex-1">{i.name}</span>
                      <span className="flex items-center gap-2">
                        <button type="button" onClick={() => change(i.name, -1)} aria-label={`Remove one ${i.name}`} className="h-6 w-6 rounded-full bg-white font-bold">−</button>
                        <span className="w-4 text-center font-semibold">{i.qty}</span>
                        <button type="button" onClick={() => change(i.name, 1)} aria-label={`Add one ${i.name}`} className="h-6 w-6 rounded-full bg-white font-bold">+</button>
                      </span>
                      <span className="w-16 text-right font-semibold text-green">RM{(i.price * i.qty).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex justify-between border-t border-ink/15 pt-4 font-bold">
                  <span>Subtotal</span>
                  <span className="text-green">RM{subtotal.toFixed(2)}</span>
                </div>
              </>
            )}
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() => setStep("method")}
              className="btn-green mt-6 w-full disabled:opacity-40"
            >
              Continue
            </button>
          </aside>
        </div>
      )}

      {/* STEP 2 — pickup or delivery */}
      {step === "method" && (
        <div className="mx-auto max-w-3xl">
          <h2 className="display text-4xl text-green sm:text-5xl">How would you like it?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMethod("pickup")}
              className={`rounded-3xl border-2 p-7 text-left transition-colors ${
                method === "pickup" ? "border-green bg-green-pale" : "border-ink/15 hover:border-green/50"
              }`}
            >
              <h3 className="display text-2xl text-green">Pick up</h3>
              <p className="mt-2 text-ink/70">Collect from the restaurant at {site.address.unit}. Ready in about 20 minutes.</p>
              <p className="mt-4 font-bold text-green">No extra charge</p>
            </button>

            <button
              type="button"
              onClick={() => setMethod("delivery")}
              className={`rounded-3xl border-2 p-7 text-left transition-colors ${
                method === "delivery" ? "border-green bg-green-pale" : "border-ink/15 hover:border-green/50"
              }`}
            >
              <h3 className="display text-2xl text-green">Delivery</h3>
              <p className="mt-2 text-ink/70">Itek Itek arranges a rider to your address. Delivery fee is paid by the customer.</p>
              <p className="mt-4 font-bold text-green">+ RM{DELIVERY_FEE.toFixed(2)}</p>
            </button>
          </div>

          <div className="mt-8 rounded-2xl bg-green-pale p-6">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>RM{subtotal.toFixed(2)}</span></div>
            {method === "delivery" && (
              <div className="mt-1 flex justify-between text-sm"><span>Delivery</span><span>RM{fee.toFixed(2)}</span></div>
            )}
            <div className="mt-3 flex justify-between border-t border-ink/15 pt-3 text-lg font-bold">
              <span>Total</span><span className="text-green">RM{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => setStep("order")} className="btn-outline-green">Back</button>
            <button type="button" disabled={!method} onClick={() => setStep("details")} className="btn-green disabled:opacity-40">
              Continue
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 — details */}
      {step === "details" && (
        <div className="mx-auto max-w-2xl">
          <h2 className="display text-4xl text-green sm:text-5xl">
            {method === "delivery" ? "Where should it go?" : "Who is collecting?"}
          </h2>
          <p className="mt-3 text-ink/70">
            {method === "delivery"
              ? "Itek Itek will confirm the delivery time on WhatsApp once the order is in."
              : `Collect from ${site.address.unit}. Itek Itek will message when it is ready.`}
          </p>

          <form onSubmit={submitDetails} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>Name</label>
                <input id="name" name="name" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="phone" className={labelCls}>Phone</label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
              </div>
            </div>

            {method === "delivery" && (
              <div>
                <label htmlFor="address" className={labelCls}>Delivery address</label>
                <textarea id="address" name="address" rows={3} required placeholder="Unit or house number, street, area, postcode" className={field} />
              </div>
            )}

            <div>
              <label htmlFor="notes" className={labelCls}>Notes <span className="font-normal text-ink/50">(optional)</span></label>
              <textarea id="notes" name="notes" rows={2} placeholder="Less spicy, no coriander, anything else" className={field} />
            </div>

            <div className="rounded-2xl bg-green-pale p-6">
              <h3 className="font-bold">Order summary</h3>
              <ul className="mt-3 space-y-1 text-sm">
                {cart.map((i) => (
                  <li key={i.name} className="flex justify-between gap-3">
                    <span>{i.qty} × {i.name}</span>
                    <span>RM{(i.price * i.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              {method === "delivery" && (
                <div className="mt-2 flex justify-between text-sm"><span>Delivery</span><span>RM{fee.toFixed(2)}</span></div>
              )}
              <div className="mt-3 flex justify-between border-t border-ink/15 pt-3 font-bold">
                <span>Total</span><span className="text-green">RM{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={() => setStep("method")} className="btn-outline-green">Back</button>
              <button type="submit" className="btn-green">Send order on WhatsApp</button>
            </div>
            <p className="text-sm text-ink/60">
              Payment is arranged on WhatsApp or on collection. Nothing is charged on this page.
            </p>
          </form>
        </div>
      )}

      {/* DONE */}
      {step === "done" && (
        <div className="mx-auto max-w-xl rounded-3xl bg-green-pale p-10 text-center">
          <Image src={mascot.highFive} alt="" width={700} height={507} className="mx-auto h-28 w-auto" />
          <h2 className="display mt-5 text-4xl text-green">Order sent</h2>
          <p className="mt-3 text-ink/75">
            WhatsApp should have opened with the order ready to send. If it did not, call{" "}
            <a href={`tel:${site.phoneE164}`} className="font-semibold text-green underline">{site.phoneDisplay}</a>.
          </p>
          <button
            type="button"
            onClick={() => { setCart([]); setMethod(null); setStep("order"); }}
            className="btn-outline-green mt-7"
          >
            Start another order
          </button>
        </div>
      )}
    </div>
  );
}
