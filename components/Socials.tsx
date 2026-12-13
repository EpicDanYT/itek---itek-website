import { siFacebook, siInstagram, siTiktok } from "simple-icons";
import { site } from "@/content/site";

const links = [
  { icon: siInstagram, url: site.social.instagram },
  { icon: siFacebook, url: site.social.facebook },
  { icon: siTiktok, url: site.social.tiktok },
];

export default function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {links.map(({ icon, url }) => (
        <a key={icon.title} href={url} target="_blank" rel="noopener noreferrer" aria-label={icon.title} title={icon.title} className="grid h-11 w-11 place-items-center rounded-full border border-current transition-opacity hover:opacity-70">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d={icon.path} /></svg>
        </a>
      ))}
    </div>
  );
}
