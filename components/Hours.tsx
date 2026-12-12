import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

// Compress consecutive days with identical hours: Mon–Fri 8 am–10 pm, Sat–Sun 10 am–10 pm
function group(days: string[]) {
  const out: { first: number; last: number; open: string; close: string }[] = [];
  site.hours.forEach((h, i) => {
    const prev = out[out.length - 1];
    if (prev && prev.open === h.open && prev.close === h.close) prev.last = i;
    else out.push({ first: i, last: i, open: h.open, close: h.close });
  });
  return out.map((g) => ({ ...g, label: g.first === g.last ? days[g.first] : `${days[g.first]}–${days[g.last]}` }));
}

export default function Hours({ lang, className = "" }: { lang: Lang; className?: string }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 ${className}`}>
      {group(dict[lang].days).map((g) => (
        <div key={g.label} className="contents">
          <dt className="font-semibold">{g.label}</dt>
          <dd>{g.open} – {g.close}</dd>
        </div>
      ))}
    </dl>
  );
}
