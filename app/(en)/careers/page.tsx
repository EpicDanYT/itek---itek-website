import type { Metadata } from "next";
import Careers from "@/components/pages/Careers";
import { dict } from "@/content/i18n";

export const metadata: Metadata = { title: dict.en.careers.title, description: dict.en.meta.careers };

export default function Page() {
  return <Careers lang="en" />;
}
