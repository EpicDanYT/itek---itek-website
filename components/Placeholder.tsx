import Image from "next/image";

// Swap for a real <Image> once photos are ready. `label` tells the owner what photo goes here.
export default function Placeholder({ label, className = "", tone = "pale" }: { label: string; className?: string; tone?: "pale" | "green" }) {
  const bg = tone === "green" ? "bg-green text-white/80" : "bg-green-pale text-green/70";
  const mark = tone === "green" ? "/brand/mark-white.png" : "/brand/mark-green.png";
  return (
    <div role="img" aria-label={`Photo placeholder: ${label}`} className={`relative flex items-center justify-center overflow-hidden ${bg} ${className}`}>
      <Image src={mark} alt="" width={120} height={120} className="h-16 w-auto opacity-30 sm:h-24" />
      <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-green-deep">Photo: {label}</span>
    </div>
  );
}
