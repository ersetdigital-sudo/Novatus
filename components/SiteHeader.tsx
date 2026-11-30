import Link from "next/link";
import MobileMenu from "./MobileMenu";

function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg className="shrink-0" style={{ width: size, height: size }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#14140F" />
      <path d="M21 47V30a11 11 0 0 1 22 0v3" fill="none" stroke="#C6F432" strokeWidth="8" strokeLinecap="round" />
      <circle cx="43" cy="45.5" r="4.6" fill="#C6F432" />
    </svg>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-[#E4E1D8]">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="novatus">
          <Logo />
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
