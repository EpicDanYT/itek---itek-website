import type { Metadata } from "next";
import Contact from "@/components/pages/Contact";
import { dict, type Lang } from "@/content/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = dict[(await params).lang as Lang];
  return { title: t.contact.title, description: t.meta.contact };
}

export default async function Page({ params }: Props) {
  return <Contact lang={(await params).lang as Lang} />;
}
