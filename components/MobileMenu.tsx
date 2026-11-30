"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/#cara", label: "Cara Bayar" },
  { href: "/#promo", label: "Promo" },
  { href: "/#faq", label: "Bantuan" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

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
        className="md:hidden w-10 h-10 rounded-full border border-[#E4E1D8] bg-white grid place-items-center hover:bg-[#F6F4EE]"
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
                className="absolute inset-0 bg-[#14140F]/45 backdrop-blur-[2px]"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
              />
              <div
                id="mobile-menu"
                className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-[#F6F4EE] shadow-2xl flex flex-col"
              >
                <div className="h-16 px-5 flex items-center justify-between border-b border-[#E4E1D8]">
                  <span className="disp text-xl">Menu</span>
                  <button
                    type="button"
                    className="w-10 h-10 rounded-full border border-[#E4E1D8] bg-white grid place-items-center"
                    onClick={() => setOpen(false)}
                    aria-label="Tutup menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="p-4 flex flex-col gap-1 overflow-y-auto">
                  {LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 rounded-2xl font-bold hover:bg-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto p-5 border-t border-[#E4E1D8]">
                  <Link href="/#layanan" onClick={() => setOpen(false)} className="btn w-full">
                    Bayar Sekarang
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
