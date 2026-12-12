import type { Metadata } from "next";
import Contact from "@/components/pages/Contact";
import { dict } from "@/content/i18n";

export const metadata: Metadata = { title: dict.en.contact.title, description: dict.en.meta.contact };

export default function Page() {
  return <Contact lang="en" />;
}
