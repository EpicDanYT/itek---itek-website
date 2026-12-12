import Image from "next/image";
import { halalCertificate, halalNumber } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function HalalBadge({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = dict[lang].hero;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image src="/brand/halal-logo.png" alt={t.halal} width={312} height={312} className="h-24 w-24 shrink-0 rounded-full" />
      <div className="text-sm text-white/85">
        <p className="font-semibold text-white">{t.certText}</p>
        <a href={halalCertificate} target="_blank" rel="noopener" className="mt-1 inline-block font-semibold underline underline-offset-4 hover:text-yolk">
          {t.certLink}
        </a>
        <p className="mt-1 text-xs text-white/70">{halalNumber}</p>
      </div>
    </div>
  );
}
