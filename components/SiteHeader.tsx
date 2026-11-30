import Link from "next/link";
import BrandMark from "./BrandMark";
import MobileMenu from "./MobileMenu";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-[#E4E1D8]">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="novatus">
          <BrandMark />
          <span className="disp text-[22px]">novatus</span>
        </Link>
        <nav className="hidden md:flex gap-7 text-sm font-semibold text-[#6B6A63]">
          <Link href="/#layanan" className="hover:text-[#14140F]">
            Layanan
          </Link>
          <Link href="/#cara" className="hover:text-[#14140F]">
            Cara Bayar
          </Link>
          <Link href="/#promo" className="hover:text-[#14140F]">
            Promo
          </Link>
          <Link href="/#faq" className="hover:text-[#14140F]">
            Bantuan
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#layanan" className="btn hidden sm:inline-flex !py-2.5 !px-4 text-sm">
            Bayar Sekarang
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
