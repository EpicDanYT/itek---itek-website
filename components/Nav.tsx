"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/menu/", label: "Menu" },
  { href: site.orderUrl, label: "Order online" },
  { href: "/book/", label: "Book" },
  { href: "/about/", label: "Our story" },
  { href: "/feedback/", label: "Feedback" },
  { href: "/contact/", label: "Find us" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-paper/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="Itek Itek home" className="flex items-center">
          <Image src="/brand/logo-horizontal-green.png" alt="Itek Itek" width={150} height={52} priority className="h-11 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="font-semibold text-ink/80 hover:text-green">{l.label}</Link>
          ))}
          <a href={`https://wa.me/${site.whatsapp}`} className="btn-yolk !py-2">WhatsApp</a>
        </nav>
        <button
          className="md:hidden rounded p-2 text-green"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="md:hidden border-t border-green/10 bg-paper">
          <div className="container-x flex flex-col py-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-semibold text-ink/85">{l.label}</Link>
            ))}
            <a href={`https://wa.me/${site.whatsapp}`} className="btn-yolk mt-2 mb-2">WhatsApp us</a>
          </div>
        </nav>
      )}
    </header>
  );
}
