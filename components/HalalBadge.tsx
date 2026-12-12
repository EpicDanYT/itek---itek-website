import Image from "next/image";
import { halalNumber } from "@/content/site";

export default function HalalBadge({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/halal-logo.png"
      alt={`Malaysia halal certification logo, ${halalNumber}`}
      width={464}
      height={520}
      className={`w-24 rounded-2xl bg-white p-2 ${className}`}
    />
  );
}
