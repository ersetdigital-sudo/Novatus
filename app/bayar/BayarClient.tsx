"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import Steps from "@/components/Steps";
import { getOrder, rp, setOrder, type Order } from "@/lib/novatus";

function Countdown({ created }: { created: number }) {
  const [left, setLeft] = useState(900);

  useEffect(() => {
    const end = created + 15 * 60000;
    const tick = () => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [created]);

  return (
    <span>
      {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
    </span>
  );
}

export default function BayarClient({ qrisImage, qrisNote }: { qrisImage: string; qrisNote: string }) {
  const router = useRouter();
  const [order, setOrderState] = useState<Order | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const current = getOrder();
    if (!current || !current.pay) {
      router.replace("/");
      return;
    }
    setOrderState(current);
    router.prefetch("/sukses");
  }, [router]);

  if (!order) {
    return <main className="max-w-3xl mx-auto px-5 py-8" />;
  }

  const done = () => {
    if (submitting) return;
    setSubmitting(true);
    setOrder({ ...order, paid: Date.now() });
    router.push("/sukses");
  };

  return (
    <main className="max-w-3xl mx-auto px-5 py-8">
      <Breadcrumb
        items={[{ label: "Beranda", href: "/" }, { label: "Ringkasan" }, { label: "Pembayaran" }]}
        className="mb-4"
      />
      <Steps on={3} />
      <div className="card p-6 md:p-10 mt-8 text-center overflow-hidden relative">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F4FCDD] to-transparent" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#FF5B37] rounded-full px-4 py-1.5">
            Menunggu pembayaran · <Countdown created={order.created} />
          </div>
          <p className="mt-5 text-[#6B6A63]">Total yang harus dibayar</p>
          <div className="disp text-5xl md:text-6xl mt-2">{rp(order.total)}</div>
          <p className="mt-2 font-semibold">{order.pay.n}</p>

          <div className="mt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrisImage}
              alt="QRIS"
              width={256}
              height={256}
              loading="eager"
              decoding="async"
              className="inline-block w-64 h-auto max-w-full rounded-3xl bg-white border-2 border-[#14140F] p-3 shadow-[8px_8px_0_#C6F432]"
            />
            <p className="text-sm text-[#6B6A63] mt-3">Scan dengan aplikasi e-wallet atau m-banking</p>
            {qrisNote ? <p className="text-sm text-[#6B6A63] mt-1 max-w-md mx-auto">{qrisNote}</p> : null}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              className="btn btn-lime !px-8 !py-4"
              style={{ boxShadow: "inset 0 0 0 1.5px #14140F" }}
              onClick={done}
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Memproses..." : "Saya sudah bayar"}
            </button>
          </div>
        </div>
      </div>

      <div className="card p-6 md:p-8 mt-6">
        <h2 className="text-2xl">Cara pembayaran</h2>
        <ol className="mt-5 space-y-3 text-sm">
          {[
            "Buka aplikasi e-wallet / m-banking yang mendukung QRIS",
            "Pilih menu Scan / Bayar",
            "Arahkan kamera ke kode QR di atas",
            "Periksa nominal lalu konfirmasi pembayaran",
          ].map((step, index) => (
            <li key={step} className="flex gap-3 items-start">
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#C6F432] grid place-items-center font-bold text-xs">
                {index + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}