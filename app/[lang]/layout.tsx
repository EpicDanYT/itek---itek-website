import Document, { siteMetadata } from "@/components/Document";
import type { Lang } from "@/content/i18n";

// Malay and Chinese pages. English lives at the site root, in app/(en).
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "ms" }, { lang: "zh" }];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang as Lang);
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  return <Document lang={(await params).lang as Lang}>{children}</Document>;
}
