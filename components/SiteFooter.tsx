function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg className="shrink-0" style={{ width: size, height: size }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#14140F" />
      <path d="M21 47V30a11 11 0 0 1 22 0v3" fill="none" stroke="#C6F432" strokeWidth="8" strokeLinecap="round" />
      <circle cx="43" cy="45.5" r="4.6" fill="#C6F432" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#E4E1D8] bg-white mt-20">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between gap-6 text-sm text-[#6B6A63]">
        <div>
          <div className="flex items-center gap-2">
            <Logo />
            <span className="disp text-lg text-[#14140F]">novatus</span>
          </div>
          <p className="mt-1">Bayar tagihan & isi ulang, beres dalam hitungan detik.</p>
        </div>
        <p>© 2026 novatus. Transaksi diamankan enkripsi SSL 256-bit.</p>
      </div>
    </footer>
  );
}
