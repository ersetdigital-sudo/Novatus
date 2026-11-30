"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import Icon from "@/components/Icon";
import Steps from "@/components/Steps";
import { SVC, rp, setOrder, type Order, type Service } from "@/lib/novatus";

type Bill = NonNullable<Service["bill"]>;

const OPERATOR_PREFIXES: Array<[string, string[]]> = [
  ["Telkomsel", ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"]],
  ["Indosat", ["0814", "0815", "0816", "0855", "0856", "0857", "0858"]],
  ["XL", ["0817", "0818", "0819", "0859", "0877", "0878"]],
  ["Axis", ["0831", "0832", "0833", "0838"]],
  ["Tri", ["0895", "0896", "0897", "0898", "0899"]],
  ["Smartfren", ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"]],
];

function normalizeNumber(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = "0" + digits.slice(2);
  else if (digits.startsWith("8")) digits = "0" + digits;
  return digits;
}

function detectOperator(value: string) {
  const digits = normalizeNumber(value);
  if (digits.length < 4) return null;
  const prefix = digits.slice(0, 4);
  return OPERATOR_PREFIXES.find(([, prefixes]) => prefixes.includes(prefix))?.[0] ?? null;
}

export default function BuyForm({
  initialKey,
  initialNum,
  services,
}: {
  initialKey: string;
  initialNum: string;
  services: Record<string, Service>;
}) {
  const router = useRouter();
  const [key, setKey] = useState(initialKey);
  const [sel, setSel] = useState<number | null>(null);
  const [sub, setSub] = useState<string | null>(
    services[initialKey]?.sub?.[0] ?? SVC[initialKey]?.sub?.[0] ?? null,
  );
  const [bill, setBill] = useState<Bill | null>(null);
  const [num, setNum] = useState(initialNum);
  const [err, setErr] = useState(false);

  useEffect(() => {
    router.prefetch("/checkout");
  }, [router]);

  const service = services[key] ?? SVC[key] ?? SVC.pulsa;
  const mobileService = key === "pulsa" || key === "data";
  const operator = mobileService ? detectOperator(num) : null;
  const digits = normalizeNumber(num);
  const valid = digits.length >= 8;
  const item = service.type === "pre" && sel !== null ? service.items?.[sel] : null;
  const subtotal = service.type === "pre" ? item?.p ?? 0 : bill ? bill.amt + bill.fee : 0;
  const canNext = valid && (service.type === "pre" ? sel !== null : Boolean(bill));

  const changeKey = (nextKey: string) => {
    const next = services[nextKey] ?? SVC[nextKey];
    setKey(nextKey);
    setSel(null);
    setBill(null);
    setSub(next?.sub?.[0] ?? null);
    setErr(false);
  };

  const checkBill = () => {
    if (!valid) {
      setErr(true);
      return;
    }
    setBill(service.bill ?? null);
  };

  const next = () => {
    if (!canNext) return;
    const chosen = service.type === "pre" ? service.items?.[sel ?? 0] : null;
    const itemId = service.type === "bill" ? service.billItemId : chosen?.id;
    const price = service.type === "bill" ? bill?.amt ?? 0 : chosen?.p ?? 0;

    const orderSub = sub ?? operator;
    const order: Order = {
      svc: key,
      svcName: service.n,
      sub: orderSub,
      num,
      item: service.type === "bill" ? `Tagihan ${bill?.per}` : chosen?.l ?? "",
      price,
      fee: 0,
      cust: bill?.name ?? null,
      id: "LNS" + Date.now().toString().slice(-9),
      pay: { id: "qris", n: "QRIS", fee: 0 },
      disc: 0,
      total: service.type === "bill" ? price + (bill?.fee ?? 0) : price,
      created: Date.now(),
      paid: 0,
      itemId,
      status: "draft",
    };

    setOrder(order);
    router.push("/checkout");
  };

  return (
    <main className="max-w-6xl mx-auto px-5 py-8">
      <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: service.n }]} className="mb-4" />
      <Steps on={1} />

      <div className="flex gap-2 overflow-x-auto mt-6 pb-2">
        {Object.entries(services).map(([k, s]) => (
          <button key={k} className={`tab ${k === key ? "on" : ""}`} onClick={() => changeKey(k)} type="button">
            {s.n}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6 mt-4">
        <div className="card p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: service.bg }}>
              <Icon name={key} color={service.c} size={24} />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold">{service.n}</h1>
              <p className="text-sm text-[#6B6A63]">Isi data lalu pilih produk</p>
            </div>
          </div>

          {service.sub ? (
            <div className="mt-6">
              <label className="text-sm font-semibold text-[#6B6A63]">Pilih provider</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {service.sub.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={`opt !py-2 !px-4 text-sm font-semibold ${name === sub ? "on" : ""}`}
                    onClick={() => setSub(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <label className="block mt-6 text-sm font-semibold text-[#6B6A63]">{service.f}</label>
          <div className="flex gap-2 mt-2">
            <input
              className="input"
              inputMode="numeric"
              placeholder={service.ph}
              value={num}
              onChange={(event) => {
                setNum(event.target.value);
                setErr(false);
              }}
            />
            {service.type === "bill" ? (
              <button type="button" className="btn btn-ghost shrink-0" onClick={checkBill}>
                Cek Tagihan
              </button>
            ) : null}
          </div>
          {err ? <p className="text-sm text-red-600 mt-2">Nomor belum valid (min. 8 digit).</p> : null}
          {mobileService && digits.length >= 4 ? (
            <p className={`text-sm mt-2 font-semibold ${operator ? "text-[#0A7A57]" : "text-[#B45309]"}`}>
              {operator ? `Operator terdeteksi: ${operator}` : "Operator belum dikenali dari prefix nomor ini."}
            </p>
          ) : null}

          {service.type === "pre" ? (
            <div className="mt-7">
              <div className="text-sm font-semibold text-[#6B6A63]">Pilih nominal</div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                {service.items?.map((it, index) => (
                  <button
                    key={it.id ?? it.l}
                    type="button"
                    className={`opt ${sel === index ? "on" : ""}`}
                    onClick={() => setSel(index)}
                  >
                    <div className="font-extrabold">{it.l}</div>
                    <div className="text-xs text-[#6B6A63] mt-0.5">{it.s}</div>
                    <div className="mt-3 text-[#14140F] font-bold">{rp(it.p)}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {service.type === "bill" && bill ? (
            <div className="mt-7">
              <div className="rounded-2xl bg-[#F6F4EE] border border-[#E4E1D8] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0CA678]">✓ Tagihan ditemukan</div>
                <div className="grid grid-cols-2 gap-y-3 mt-4 text-sm">
                  <span className="text-[#6B6A63]">Nama</span>
                  <b>{bill.name}</b>
                  <span className="text-[#6B6A63]">Periode</span>
                  <b>{bill.per}</b>
                  <span className="text-[#6B6A63]">Tagihan</span>
                  <b>{rp(bill.amt)}</b>
                  <span className="text-[#6B6A63]">Biaya admin</span>
                  <b>{rp(bill.fee)}</b>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <aside className="card p-6 h-fit lg:sticky lg:top-24">
          <div className="font-bold text-lg">Ringkasan</div>
          <div className="mt-4 text-sm text-[#6B6A63]">
            {canNext ? (
              <>
                <div className="flex justify-between py-1">
                  <span>Layanan</span>
                  <b className="text-[#14140F]">{service.n}{sub ? ` · ${sub}` : operator ? ` · ${operator}` : ""}</b>
                </div>
                <div className="flex justify-between py-1">
                  <span>Nomor</span>
                  <b className="text-[#14140F]">{num}</b>
                </div>
                <div className="flex justify-between py-1">
                  <span>Produk</span>
                  <b className="text-[#14140F]">{service.type === "bill" ? `Tagihan ${bill?.per}` : item?.l}</b>
                </div>
                <div className="border-t border-dashed border-[#E4E1D8] my-3" />
                <div className="flex justify-between text-base">
                  <span>Subtotal</span>
                  <b className="text-[#14140F]">{rp(subtotal)}</b>
                </div>
              </>
            ) : (
              "Belum ada produk dipilih."
            )}
          </div>
          <button className="btn w-full mt-6" onClick={next} disabled={!canNext}>
            Lanjut ke Ringkasan →
          </button>
        </aside>
      </div>
    </main>
  );
}
