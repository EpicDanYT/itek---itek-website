import type { Metadata } from "next";
import Media from "@/components/pages/Media";
import { dict, type Lang } from "@/content/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = dict[(await params).lang as Lang];
  return { title: t.media.title, description: t.meta.media };
}

export default async function Page({ params }: Props) {
  return <Media lang={(await params).lang as Lang} />;
}
