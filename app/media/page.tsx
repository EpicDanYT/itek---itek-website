import type { Metadata } from "next";
import Videos from "@/components/Videos";
import { press } from "@/content/site";

export const metadata: Metadata = {
  title: "Media",
  description: "Read press coverage of Itek Itek and watch food reviewers try our roast duck.",
};

export default function Media() {
  return (
    <>
      <section className="container-x py-16">
        <h1 className="display text-5xl text-green sm:text-6xl">In the media</h1>
        <ul className="mt-10 grid max-w-3xl gap-6">
          {press.map((item) => (
            <li key={item.url} className="rounded-3xl border-2 border-green/15 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold text-ink/60">{item.outlet} · {item.date}</p>
              <h2 className="mt-2 text-2xl font-bold text-green">{item.title}</h2>
              <p className="mt-3 text-ink/75">{item.summary}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-outline-green mt-6">Read the article</a>
            </li>
          ))}
        </ul>
      </section>
      <Videos />
    </>
  );
}
