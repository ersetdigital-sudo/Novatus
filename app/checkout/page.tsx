"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import Steps from "@/components/Steps";
import { PAY, getOrder, rp, setOrder, type Order } from "@/lib/novatus";

type Pay = (typeof PAY)[number]["items"][number];

export default function CheckoutPage() {
  const router = useRouter();
  const [order, setOrderState] = useState<Order | null>(null);
  const [pm, setPm] = useState<Pay | null>(null);
  const [disc, setDisc] = useState(0);
  const [promo, setPromo] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const current = getOrder();
    if (!current) {
      router.replace("/");
      return;
    }
    setOrderState(current);
    setPm(PAY[0].items[0]);
    router.prefetch("/bayar");
  }, [router]);

  if (!order) {
    return <main className="max-w-6xl mx-auto px-5 py-8" />;
  }

  const total = order.price + order.fee + (pm?.fee ?? 0) - disc;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "LUNASBARU") {
      setDisc(Math.min(15000, Math.round(order.price * 0.1)));
      setPromoMsg("Promo berhasil dipakai!");
    } else {
      setDisc(0);
      setPromoMsg("Kode promo tidak valid.");
    }
  };

  const pay = async () => {
    if (!pm || busy) return;
    setBusy(true);
    setErr("");

    if (order.itemId) {
      try {
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            svc: order.svc,
            itemId: order.itemId,
            target: order.num,
            choice: order.sub,
            discount: disc,
          }),
        });
        const json = (await response.json()) as Order & { error?: string };
        if (!response.ok) {
          setErr(json.error ?? "Gagal membuat pesanan.");
          setBusy(false);
          return;
        }
        setOrder({ ...json, email });
        router.push("/bayar");
        return;
      } catch {
        setErr("Gagal menghubungi server.");
        setBusy(false);
        return;
      }
    }

    setOrder({ ...order, pay: pm, disc, total, email, created: Date.now() });
    router.push("/bayar");
  };

  const detail = [
    ["Layanan", order.svcName + (order.sub ? ` · ${order.sub}` : "")],
    ["Nomor", order.num],
    ...(order.cust ? [["Nama pelanggan", order.cust]] : []),
    ["Produk", order.item],
    ["ID Pesanan", order.id],
  ];

  return (
    <main className="max-w-6xl mx-auto px-5 py-8">
      <Breadcrumb
        items={[{ label: "Beranda", href: "/" }, { label: order.svcName }, { label: "Ringkasan" }]}
        className="mb-4"
      />
      <Steps on={2} />
      <div className="grid lg:grid-cols-[1fr_380px] gap-6 mt-8">
        <div className="space-y-6">
          <div className="card p-6 md:p-8">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl">Detail pesanan</h1>
              <button type="button" onClick={() => history.back()} className="text-sm font-semibold text-[#14140F]">
                Ubah
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-y-3 text-sm">
              {detail.map(([label, value]) => (
                <div key={label} className="contents">
                  <span className="text-[#6B6A63]">{label}</span>
                  <b className="text-right">{value}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="text-2xl">Metode pembayaran</h2>
            <div className="mt-5 space-y-5">
              {PAY.map((group) => (
                <div key={group.g}>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B6A63]">{group.g}</div>
                  <div className="grid gap-2 mt-2">
                    {group.items.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        className={`opt flex items-center justify-between ${pm?.id === method.id ? "on" : ""}`}
                        onClick={() => setPm(method)}
                      >
                        <span className="flex items-center gap-3">
                          {method.id === "qris" ? (
                            <img
                              src="/img/qris-logo.svg"
                              alt=""
                              width={64}
                              height={24}
                              className="h-6 w-auto shrink-0"
                              draggable={false}
                            />
                          ) : null}
                          <span>
                            <b className="block text-sm">{method.n}</b>
                            <span className="text-xs text-[#6B6A63]">{method.d || (method.fee ? `Biaya ${rp(method.fee)}` : "Tanpa biaya")}</span>
                          </span>
                        </span>
                        <span
                          className="w-5 h-5 rounded-full border-2 border-[#CFCBBE]"
                          style={pm?.id === method.id ? { border: "6px solid #14140F", background: "#C6F432" } : undefined}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="text-2xl">Kirim struk ke</h2>
            <input
              className="input mt-4 !font-medium"
              type="email"
              placeholder="email@kamu.com (opsional)"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>

        <aside className="rounded-[28px] bg-[#14140F] text-white p-7 h-fit lg:sticky lg:top-24 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-56 h-56 rounded-full bg-[#C6F432] opacity-20 blur-3xl" />
          <h2 className="relative text-2xl">Total pembayaran</h2>
          <div className="relative flex gap-2 mt-5">
            <input
              className="input !py-3 !text-sm uppercase !bg-white/10 !border-white/15 !text-white placeholder:text-white/40"
              placeholder="Kode promo"
              value={promo}
              onChange={(event) => setPromo(event.target.value)}
            />
            <button type="button" className="btn btn-lime !py-3 text-sm" onClick={applyPromo}>
              Pakai
            </button>
          </div>
          <p className={`text-xs mt-2 ${promoMsg.includes("berhasil") ? "text-[#0CA678]" : "text-red-400"}`}>{promoMsg}</p>

          <div className="relative mt-5 text-sm space-y-2.5">
            <div className="flex justify-between">
              <span className="text-white/50">Harga produk</span>
              <span>{rp(order.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Biaya admin</span>
              <span>{rp(order.fee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Biaya pembayaran</span>
              <span>{rp(pm?.fee ?? 0)}</span>
            </div>
            {disc ? (
              <div className="flex justify-between text-[#C6F432]">
                <span>Diskon promo</span>
                <span>-{rp(disc)}</span>
              </div>
            ) : null}
            <div className="border-t border-dashed border-white/15 pt-4 mt-2 flex justify-between items-end">
              <span className="font-semibold">Total</span>
              <span className="disp text-3xl text-[#C6F432]">{rp(total)}</span>
            </div>
          </div>

          {err ? <p className="relative text-sm font-semibold text-red-400 mt-3">{err}</p> : null}
          <button className="relative btn btn-lime w-full mt-6 !py-4 text-base" onClick={pay} disabled={!pm || busy}>
            {busy ? "Membuat pesanan..." : pm ? `Bayar ${rp(total)} →` : "Pilih metode pembayaran"}
          </button>
          <p className="relative text-xs text-center text-white/40 mt-3">
            Dengan melanjutkan, kamu menyetujui Syarat & Ketentuan novatus.
          </p>
        </aside>
      </div>
    </main>
  );
}
