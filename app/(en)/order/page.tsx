import type { Metadata } from "next";
import Order from "@/components/pages/Order";
import { dict } from "@/content/i18n";

export const metadata: Metadata = { title: dict.en.nav.order, description: dict.en.meta.order };

export default function Page() {
  return <Order lang="en" />;
}
