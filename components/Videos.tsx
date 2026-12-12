import { videos } from "@/content/site";

export default function Videos() {
  return (
    <section className="bg-green-deep py-20 text-white">
      <div className="container-x">
        <h2 className="display text-center text-5xl sm:text-6xl">Watch the reviews</h2>
        <div className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
          {videos.map((v) => (
            <video key={v.src} src={v.src} poster={v.poster} aria-label={v.label} controls playsInline preload="none" className="aspect-[9/16] w-full rounded-3xl bg-black object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}
