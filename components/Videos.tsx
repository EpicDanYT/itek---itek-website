type Video = { src: string; poster: string };

export default function Videos({ title, items, labels, className }: { title: string; items: Video[]; labels: string[]; className: string }) {
  return (
    <section className={`py-20 ${className}`}>
      <div className="container-x">
        <h2 className="display text-center text-5xl sm:text-6xl">{title}</h2>
        <ul className={`mx-auto mt-10 grid grid-cols-2 gap-3 sm:gap-6 ${items.length > 2 ? "lg:grid-cols-4" : "max-w-2xl"}`}>
          {items.map((v, i) => (
            <li key={v.src}>
              <video src={v.src} poster={v.poster} aria-label={labels[i]} controls playsInline preload="none" className="aspect-[9/16] w-full rounded-2xl bg-black object-cover sm:rounded-3xl" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
