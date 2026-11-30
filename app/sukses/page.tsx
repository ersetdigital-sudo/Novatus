"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import Steps from "@/components/Steps";
import { getOrder, rp, type Order } from "@/lib/novatus";

export default function SuksesPage() {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const current = getOrder();
    if (!current || !current.paid) {
      router.replace("/");
      return;
    }
    setOrder(current);
  }, [router]);

  if (!order) {
    return <main className="max-w-xl mx-auto px-5 py-8" />;
  }

  const paid = order.status === "paid";
  let token = "";
  if (order.svc === "pln") {
    for (let i = 0; i < 20; i++) {
      token += (order.id.charCodeAt(i % order.id.length) * (i + 7)) % 10;
    }
  }

  const paidAt = new Date(order.paid);
  const receipt = [
    ["ID Pesanan", order.id],
    ["Waktu", paidAt.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })],
    ["Layanan", order.svcName + (order.sub ? ` · ${order.sub}` : "")],
    ["Nomor", order.num],
    ...(order.cust ? [["Pelanggan", order.cust]] : []),
    ["Produk", order.item],
    ["Metode", order.pay.n],
    ...(order.disc ? [["Diskon", `-${rp(order.disc)}`]] : []),
    ["Total dibayar", rp(order.total)],
  ];

  return (
    <main className="max-w-xl mx-auto px-5 py-8">
      <Breadcrumb
        items={[{ label: "Beranda", href: "/" }, { label: "Pembayaran" }, { label: "Selesai" }]}
        className="mb-4"
      />
      <Steps on={5} />
      <div className="card mt-8 overflow-hidden">
        <div className="p-8 text-center" style={{ background: "#C6F432" }}>
          <div className="pop w-20 h-20 mx-auto rounded-full bg-[#14140F] grid place-items-center shadow-[0_15px_40px_-10px_#14140F]">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C6F432" strokeWidth="3" strokeLinecap="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="text-4xl mt-5">{paid ? "Transaksi berhasil!" : "Pembayaran diterima!"}</h1>
          <p className="mt-2 font-medium">
            {paid
              ? `${order.svcName} ${order.item} untuk ${order.num} sudah diproses.`
              : "Pembayaran akan dicek admin maksimal 15 menit. Simpan invoice untuk cek status."}
          </p>
        </div>

        {token && paid ? (
          <div className="mx-6 mt-6">
            <div className="rounded-3xl bg-[#14140F] text-white p-6 text-center">
              <div className="text-sm font-semibold text-white/50">Token listrik</div>
              <div className="text-xl md:text-2xl font-extrabold tracking-widest mt-2 text-[#C6F432]">
                {token.match(/.{4}/g)?.join(" ")}
              </div>
            </div>
          </div>
        ) : null}

        <div className="p-6">
          <div className="border-t border-dashed border-[#E4E1D8] pt-5 grid grid-cols-2 gap-y-3 text-sm">
            {receipt.map(([label, value], index) => (
              <div key={label} className="contents">
                <span className="text-[#6B6A63]">{label}</span>
                <b className={`text-right ${index === receipt.length - 1 ? "disp text-xl" : ""}`}>{value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button className="btn btn-ghost flex-1" onClick={() => window.print()}>
          Unduh struk
        </button>
        <Link href="/" className="btn flex-1">
          Transaksi lagi
        </Link>
      </div>
    </main>
  );
}
