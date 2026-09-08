import { site } from "@/content/site";

// Compress consecutive days with identical hours: Mon–Fri 8 am–10 pm, Sat–Sun 10 am–10 pm
function group() {
  const out: { label: string; open: string; close: string }[] = [];
  for (const h of site.hours) {
    const last = out[out.length - 1];
    if (last && last.open === h.open && last.close === h.close) {
      last.label = `${last.label.split("–")[0]}–${h.day.slice(0, 3)}`;
    } else out.push({ label: h.day.slice(0, 3), open: h.open, close: h.close });
  }
  return out;
}

export default function Hours({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 ${className}`}>
      {group().map((g) => (
        <div key={g.label} className="contents">
          <dt className="font-semibold">{g.label}</dt>
          <dd>{g.open} – {g.close}</dd>
        </div>
      ))}
    </dl>
  );
}
