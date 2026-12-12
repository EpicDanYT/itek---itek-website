import type { Metadata } from "next";
import Careers from "@/components/pages/Careers";
import { dict, type Lang } from "@/content/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = dict[(await params).lang as Lang];
  return { title: t.careers.title, description: t.meta.careers };
}

export default async function Page({ params }: Props) {
  return <Careers lang={(await params).lang as Lang} />;
}
