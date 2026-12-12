import type { Metadata } from "next";
import Media from "@/components/pages/Media";
import { dict } from "@/content/i18n";

export const metadata: Metadata = { title: dict.en.media.title, description: dict.en.meta.media };

export default function Page() {
  return <Media lang="en" />;
}
