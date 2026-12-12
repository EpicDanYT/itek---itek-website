import Image from "next/image";
import { halalNumber } from "@/content/site";

export default function HalalBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image src="/brand/halal-logo.png" alt="Malaysia halal certification logo" width={312} height={312} className="h-24 w-24 rounded-full" />
      <span className="text-sm font-semibold text-white/85">{halalNumber}</span>
    </div>
  );
}
