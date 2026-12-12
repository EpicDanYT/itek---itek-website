import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-paper/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="Itek Itek home">
          <Image src="/brand/logo-horizontal-green.png" alt="Itek Itek" width={150} height={52} priority className="h-9 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-3 text-sm font-semibold text-ink/80 sm:gap-8 sm:text-base">
          <a href="/#story" className="hover:text-green">Our story</a>
          <a href="/#visit" className="hidden hover:text-green sm:block">Find us</a>
          <a href="/order/" className="btn-yolk !px-4 !py-2 sm:!px-6">Order online</a>
        </nav>
      </div>
    </header>
  );
}
