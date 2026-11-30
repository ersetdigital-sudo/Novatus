"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  BadgePercent,
  ChevronRight,
  HelpCircle,
  LayoutGrid,
  Menu,
  Sparkles,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import BrandMark from "./BrandMark";

type NavLink = {
  href: string;
  label: string;
  note: string;
  icon: LucideIcon;
};

const LINKS: NavLink[] = [
  { href: "/#layanan", label: "Layanan", note: "Pulsa, data, & tagihan", icon: LayoutGrid },
  { href: "/#cara", label: "Cara Bayar", note: "Panduan QRIS", icon: Wallet },
  { href: "/#promo", label: "Promo", note: "Kode & diskon", icon: BadgePercent },
  { href: "/#faq", label: "Bantuan", note: "FAQ & CS", icon: HelpCircle },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="md:hidden w-10 h-10 rounded-full border border-[#E4E1D8] bg-white grid place-items-center shadow-sm hover:bg-[#F6F4EE]"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Menu size={21} />
      </button>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
              <button
                type="button"
                className="fade-in absolute inset-0 bg-[#14140F]/45 backdrop-blur-[2px]"
                onClick={close}
                aria-label="Tutup menu"
              />
              <div
                id="mobile-menu"
                className="drawer-in absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto overscroll-contain rounded-l-[32px] border-l border-[#E4E1D8] bg-[#F6F4EE] shadow-[-24px_0_60px_-30px_rgba(20,20,15,.55)]"
              >
                <div className="border-b border-[#E4E1D8] bg-white/70 px-5 pt-[max(1.15rem,env(safe-area-inset-top))] pb-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <BrandMark size={36} />
                      <div>
                        <div className="disp text-xl leading-none">novatus</div>
                        <div className="mt-1 text-[9px] font-bold tracking-[0.18em] text-[#8A877C]">BAYAR LEBIH GAMPANG</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="grid h-10 w-10 place-items-center rounded-full border border-[#E4E1D8] bg-white transition hover:bg-[#F6F4EE]"
                      onClick={close}
                      aria-label="Tutup menu"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="px-4 py-5">
                  <div className="px-3 text-[10px] font-bold tracking-[0.18em] text-[#A9A598]">MENU</div>
                  <nav className="mt-2 flex flex-col gap-1.5">
                    {LINKS.map(({ href, label, note, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={close}
                        className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 transition hover:border-[#E4E1D8] hover:bg-white active:scale-[0.99]"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#E4E1D8] bg-white text-[#14140F] transition group-hover:border-[#14140F] group-hover:bg-[#C6F432]">
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <b className="block text-sm">{label}</b>
                          <span className="block text-[11px] text-[#8A877C]">{note}</span>
                        </span>
                        <ChevronRight size={16} className="text-[#C9C5B8]" />
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="px-4">
                  <div className="relative overflow-hidden rounded-3xl bg-[#14140F] p-5 text-white">
                    <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#C6F432]/20 blur-2xl" />
                    <Sparkles size={20} className="relative text-[#C6F432]" />
                    <div className="disp relative mt-2 text-lg">Butuh bantuan?</div>
                    <p className="relative mt-1 text-xs text-white/60">Tim CS siap bantu proses pembayaran kamu.</p>
                    <Link
                      href="/#faq"
                      onClick={close}
                      className="relative mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#C6F432]"
                    >
                      Lihat bantuan <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                <div className="mt-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <Link href="/#layanan" onClick={close} className="btn btn-lime w-full !py-3.5">
                    Bayar Sekarang <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
