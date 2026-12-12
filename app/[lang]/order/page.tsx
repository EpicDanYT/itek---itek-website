import type { Metadata } from "next";
import Order from "@/components/pages/Order";
import { dict, type Lang } from "@/content/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = dict[(await params).lang as Lang];
  return { title: t.nav.order, description: t.meta.order };
}

export default async function Page({ params }: Props) {
  return <Order lang={(await params).lang as Lang} />;
}
