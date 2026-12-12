import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-paper/95 backdrop-blur">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-3 py-2 sm:h-16 sm:flex-nowrap sm:py-0">
        <Link href="/" aria-label="Itek Itek home">
          <Image src="/brand/logo-horizontal-green.png" alt="Itek Itek" width={150} height={52} priority className="h-9 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full justify-between pt-2 text-sm font-semibold text-ink/80 sm:order-none sm:ml-auto sm:w-auto sm:gap-6 sm:pt-0 md:gap-8 md:text-base">
          <a href="/#story" className="hover:text-green">Our story</a>
          <a href="/#signatures" className="hover:text-green">Signatures</a>
          <a href="/media/" className="hover:text-green">Media</a>
          <a href="/contact/" className="hover:text-green">Contact us</a>
        </nav>
        <a href="/order/" className="btn-yolk !px-4 !py-2 sm:!px-6">Order online</a>
      </div>
    </header>
  );
}
