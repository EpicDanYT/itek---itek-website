import Home from "@/components/pages/Home";
import type { Lang } from "@/content/i18n";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <Home lang={(await params).lang as Lang} />;
}
