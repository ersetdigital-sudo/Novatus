import Link from "next/link";
import Icon from "@/components/Icon";
import { SVC, rp } from "@/lib/novatus";

const ticker = [
  "Rina · Token PLN Rp100.000 · 2,1 dtk",
  "Dimas · 514 Diamonds MLBB · 1,8 dtk",
  "Hendra · BPJS 3 orang · 3,0 dtk",
  "Sari · Pulsa Rp50.000 · 1,2 dtk",
  "Budi · IndiHome Des 2026 · 2,7 dtk",
  "Ayu · GoPay Rp200.000 · 1,5 dtk",
  "Fajar · PDAM Nov 2026 · 2,4 dtk",
];

const steps = [
  ["Pilih layanan", "Pulsa, tagihan, atau top-up."],
  ["Masukkan nomor", "Kami cek detail pelanggan otomatis."],
  ["Pilih pembayaran", "QRIS, e-wallet, VA, atau gerai."],
  ["Selesai", "Token & struk langsung terkirim."],
];

const faqs = [
  ["Berapa lama transaksi diproses?", "Mayoritas transaksi selesai di bawah 5 detik setelah pembayaran terkonfirmasi."],
  ["Bagaimana jika transaksi gagal?", "Dana dikembalikan otomatis 100% ke metode pembayaranmu maksimal 1x24 jam."],
  ["Apakah ada biaya admin?", "Biaya admin selalu ditampilkan di halaman ringkasan sebelum kamu bayar. Tanpa biaya tersembunyi."],
];

export default function HomePage() {
  const quickItems = SVC.pulsa.items?.slice(1, 7) ?? [];
  const restSvcs = Object.entries(SVC).filter(([key]) => !["pln", "pulsa", "data", "game", "ewallet"].includes(key));

  return (
    <main>
      <section className="max-w-7xl mx-auto px-5 pt-10 md:pt-16">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-[#E4E1D8] rounded-full pl-1 pr-4 py-1 text-sm font-semibold">
              <span className="bg-[#FF5B37] text-white rounded-full px-2.5 py-0.5 text-xs font-bold">BARU</span>
              Cashback 10% buat transaksi pertama
            </div>
            <h1 className="mt-6 text-[3.2rem] leading-[.92] md:text-[5.8rem] font-extrabold">
              Bayar tagihan
              <br />
              tanpa <span className="hl">ribet.</span>
              <br />
              <span className="text-[#FF5B37]">Lebih hemat.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-[#6B6A63] max-w-lg">
              Pulsa, token PLN, BPJS, PDAM, sampai diamond game. Harga termurah, masuk dalam 5 detik, dan admin selalu transparan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#layanan" className="btn !px-7 !py-4 text-lg">
                Mulai Bayar <span className="w-7 h-7 rounded-full bg-[#C6F432] text-[#14140F] grid place-items-center">→</span>
              </Link>
              <Link href="/beli?l=pln" className="btn btn-ghost !px-7 !py-4 text-lg">
                Beli Token PLN
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-2">
                <span className="w-10 h-10 rounded-full border-2 border-[#F6F4EE] bg-[#FF5B37]" />
                <span className="w-10 h-10 rounded-full border-2 border-[#F6F4EE] bg-[#C6F432]" />
                <span className="w-10 h-10 rounded-full border-2 border-[#F6F4EE] bg-[#14140F]" />
                <span className="w-10 h-10 rounded-full border-2 border-[#F6F4EE] bg-[#B9A8FF]" />
              </div>
              <div className="text-sm">
                <b className="text-base">★ 4,9</b> dari 38.000+ ulasan
                <br />
                <span className="text-[#6B6A63]">Dipakai 1,2 juta orang tiap bulan</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[32px] bg-[#14140F] p-6 md:p-8 text-white relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#C6F432] opacity-25 blur-3xl" />
              <div className="relative flex items-center justify-between">
                <div className="disp text-xl md:text-2xl font-bold">Beli cepat</div>
                <div className="flex gap-1 text-xs font-bold">
                  <span className="bg-white text-[#14140F] rounded-full px-3 py-1.5">Pulsa</span>
                  <span className="bg-white/10 rounded-full px-3 py-1.5">Data</span>
                </div>
              </div>

              <form action="/beli" className="relative">
                <input type="hidden" name="l" value="pulsa" />
                <label className="relative block mt-6 text-sm text-white/60 font-semibold">Nomor HP</label>
                <div className="relative mt-2 flex items-center bg-white/10 rounded-2xl border border-white/15 focus-within:border-[#C6F432]">
                  <span className="pl-4 font-bold text-[#C6F432] text-sm">TSEL</span>
                  <input
                    name="n"
                    className="w-full bg-transparent px-3 py-4 text-lg font-bold outline-none placeholder:text-white/40"
                    inputMode="numeric"
                    placeholder="0812 3456 7890"
                  />
                </div>
                <div className="relative grid grid-cols-3 gap-2 mt-4">
                  {quickItems.map((it) => (
                    <Link
                      key={it.l}
                      href="/beli?l=pulsa"
                      className="rounded-xl bg-white/5 border border-white/10 hover:border-[#C6F432] p-3 text-center transition"
                    >
                      <div className="font-extrabold">{it.l.replace(".000", "rb")}</div>
                      <div className="text-[11px] text-white/50">{rp(it.p)}</div>
                    </Link>
                  ))}
                </div>
                <button className="relative btn btn-lime w-full mt-5 !py-4 text-lg">Lanjutkan →</button>
              </form>

              <div className="relative mt-4 flex justify-between text-xs text-white/50">
                <span>🔒 Enkripsi SSL 256-bit</span>
                <span>Diawasi & berizin</span>
              </div>
            </div>

            <div className="float absolute -left-6 md:-left-12 -bottom-8 bg-white border border-[#E4E1D8] rounded-2xl p-3.5 pr-5 shadow-xl flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#C6F432] grid place-items-center text-[#14140F] font-extrabold">✓</span>
              <div>
                <div className="text-xs text-[#6B6A63]">Token PLN terkirim</div>
                <div className="font-extrabold">2,1 detik</div>
              </div>
            </div>
            <div className="float absolute -right-3 -top-6 bg-[#FF5B37] text-white rounded-2xl px-4 py-2.5 shadow-xl rotate-3 font-bold text-sm" style={{ animationDelay: "1.5s" }}>
              Hemat s.d. Rp3.500/transaksi
            </div>
          </div>
        </div>
      </section>

      <div className="mt-20 bg-[#14140F] text-white py-4 overflow-hidden -rotate-1">
        <div className="marq text-sm font-semibold whitespace-nowrap">
          {[...ticker, ...ticker].map((text, index) => (
            <span key={`${text}-${index}`}>
              <span className="text-[#C6F432]">●</span> {text}
            </span>
          ))}
        </div>
      </div>

      <section id="layanan" className="max-w-7xl mx-auto px-5 mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-none">
            Satu aplikasi,
            <br />
            semua kebutuhan.
          </h2>
          <p className="text-[#6B6A63] max-w-sm">10 kategori, 800+ produk dari semua operator dan biller besar Indonesia.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <Link href="/beli?l=pln" className="col-span-2 row-span-2 rounded-[28px] bg-[#C6F432] p-7 flex flex-col justify-between min-h-[300px] group">
            <div className="flex justify-between">
              <span className="w-14 h-14 rounded-2xl bg-[#14140F] grid place-items-center">
                <Icon name="pln" color="#C6F432" size={26} />
              </span>
              <span className="bg-[#14140F] text-white text-xs font-bold rounded-full px-3 h-fit py-1.5">Paling laris</span>
            </div>
            <div>
              <div className="disp text-4xl md:text-5xl font-extrabold">Token PLN</div>
              <p className="mt-2 font-medium max-w-xs">Gratis admin tiap Jumat. Token muncul instan di layar & WhatsApp.</p>
              <div className="mt-5 inline-flex items-center gap-2 font-bold group-hover:gap-4 transition-all">Beli sekarang →</div>
            </div>
          </Link>

          <Link href="/beli?l=pulsa" className="rounded-[28px] bg-white border border-[#E4E1D8] p-6 hover:-translate-y-1 transition">
            <div className="disp text-xl md:text-2xl font-bold">Pulsa</div>
            <p className="text-sm text-[#6B6A63] mt-1">Mulai Rp6.500</p>
            <div className="mt-8"><Icon name="pulsa" size={40} /></div>
          </Link>
          <Link href="/beli?l=data" className="rounded-[28px] bg-[#B9A8FF] p-6 hover:-translate-y-1 transition">
            <div className="disp text-xl md:text-2xl font-bold">Paket Data</div>
            <p className="text-sm mt-1">Unlimited & kuota besar</p>
            <div className="mt-8"><Icon name="data" size={40} /></div>
          </Link>
          <Link href="/beli?l=game" className="rounded-[28px] bg-[#14140F] text-white p-6 hover:-translate-y-1 transition">
            <div className="disp text-xl md:text-2xl font-bold">Voucher Game</div>
            <p className="text-sm text-white/60 mt-1">Diskon s.d. 8%</p>
            <div className="mt-8"><Icon name="game" color="#C6F432" size={40} /></div>
          </Link>
          <Link href="/beli?l=ewallet" className="rounded-[28px] bg-[#FF5B37] text-white p-6 hover:-translate-y-1 transition">
            <div className="disp text-xl md:text-2xl font-bold">E-Wallet</div>
            <p className="text-sm text-white/80 mt-1">GoPay, OVO, DANA</p>
            <div className="mt-8"><Icon name="ewallet" color="#fff" size={40} /></div>
          </Link>
        </div>

        <div className="card grid grid-cols-3 sm:grid-cols-6 gap-1 mt-4 p-3">
          {restSvcs.map(([key, svc]) => (
            <Link key={key} href={`/beli?l=${key}`} className="svc">
              <span className="ic" style={{ background: svc.bg }}>
                <Icon name={key} color={svc.c} />
              </span>
              {svc.n}
            </Link>
          ))}
          <Link href="#layanan" className="svc">
            <span className="ic bg-[#14140F] text-[#C6F432] text-2xl font-bold">+</span>
            Semua
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 mt-24 grid lg:grid-cols-2 gap-6">
        <div className="rounded-[32px] bg-white border border-[#E4E1D8] p-8 md:p-10">
          <span className="text-sm font-bold text-[#FF5B37]">KENAPA NOVATUS</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-3 leading-none">Lebih murah dari minimarket.</h2>
          <div className="mt-8 space-y-4">
            <div>
              <div className="flex justify-between text-sm font-bold"><span>novatus</span><span>Rp2.500</span></div>
              <div className="h-4 mt-2 rounded-full bg-[#C6F432] w-[38%]" />
            </div>
            <div>
              <div className="flex justify-between text-sm font-semibold text-[#6B6A63]"><span>Gerai retail</span><span>Rp5.000</span></div>
              <div className="h-4 mt-2 rounded-full bg-[#E4E1D8] w-[76%]" />
            </div>
            <div>
              <div className="flex justify-between text-sm font-semibold text-[#6B6A63]"><span>Loket bank</span><span>Rp6.500</span></div>
              <div className="h-4 mt-2 rounded-full bg-[#E4E1D8] w-full" />
            </div>
          </div>
          <p className="text-xs text-[#6B6A63] mt-4">*Perbandingan biaya admin tagihan PLN pascabayar.</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-[32px] bg-[#14140F] text-white p-7 flex flex-col justify-between">
            <div className="disp text-4xl md:text-6xl font-extrabold text-[#C6F432]">&lt;5s</div>
            <p className="font-semibold">Rata-rata transaksi selesai</p>
          </div>
          <div className="rounded-[32px] bg-[#FF5B37] text-white p-7 flex flex-col justify-between">
            <div className="disp text-4xl md:text-6xl font-extrabold">100%</div>
            <p className="font-semibold">Refund otomatis kalau gagal</p>
          </div>
          <div className="col-span-2 rounded-[32px] bg-white border border-[#E4E1D8] p-7">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#14140F] text-[#C6F432] px-3 py-1.5 text-sm font-extrabold">QRIS</span>
              <div className="font-bold">Cukup satu QR, bayar dari aplikasi mana aja</div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 text-sm font-bold">
              {["GoPay", "OVO", "DANA", "ShopeePay", "LinkAja", "BCA mobile", "Livin' Mandiri", "BRImo"].map((name) => (
                <span key={name} className="rounded-full bg-[#F6F4EE] px-4 py-2">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cara" className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="text-4xl md:text-6xl font-extrabold">30 detik. <span className="text-[#6B6A63]">Beres.</span></h2>
        <div className="grid md:grid-cols-4 gap-4 mt-10">
          {steps.map(([title, desc], index) => (
            <div key={title} className={`rounded-[24px] p-7 ${index === 3 ? "bg-[#C6F432]" : "bg-white border border-[#E4E1D8]"}`}>
              <div className={`disp text-6xl font-extrabold ${index === 3 ? "" : "text-[#E4E1D8]"}`}>0{index + 1}</div>
              <div className="font-extrabold text-lg mt-6">{title}</div>
              <p className={`text-sm mt-1 ${index === 3 ? "" : "text-[#6B6A63]"}`}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="text-4xl md:text-5xl font-extrabold">Kata mereka</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="card p-7">
            <div className="text-[#FF5B37] tracking-[.2em]">★★★★★</div>
            <p className="mt-3 font-semibold text-lg">“Token PLN masuk sebelum aku sempat nutup aplikasinya. Admin juga lebih murah dari minimarket depan rumah.”</p>
            <div className="mt-5 text-sm"><b>Rina A.</b> · Bekasi</div>
          </div>
          <div className="rounded-[24px] bg-[#C6F432] p-7">
            <div className="tracking-[.2em]">★★★★★</div>
            <p className="mt-3 font-semibold text-lg">“Top-up diamond MLBB paling cepet yang pernah aku coba. Promonya juga sering banget.”</p>
            <div className="mt-5 text-sm"><b>Dimas P.</b> · Surabaya</div>
          </div>
          <div className="card p-7">
            <div className="text-[#FF5B37] tracking-[.2em]">★★★★★</div>
            <p className="mt-3 font-semibold text-lg">“BPJS sekeluarga, PDAM, internet, semua aku bayar di sini tiap awal bulan. Praktis.”</p>
            <div className="mt-5 text-sm"><b>Pak Hendra</b> · Medan</div>
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-3xl mx-auto px-5 mt-24">
        <h2 className="text-4xl font-extrabold text-center">Pertanyaan umum</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([question, answer], index) => (
            <details key={question} className="card p-6" open={index === 0}>
              <summary className="font-bold cursor-pointer">{question}</summary>
              <p className="text-[#6B6A63] mt-3">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="promo" className="max-w-7xl mx-auto px-5 mt-24">
        <div className="rounded-[36px] bg-[#14140F] text-white p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-24 w-96 h-96 rounded-full bg-[#C6F432]" />
          <div className="absolute right-40 -top-10 w-32 h-32 rounded-full bg-[#FF5B37]" />
          <div className="relative max-w-xl">
            <h2 className="text-4xl md:text-6xl font-extrabold leading-none">
              Transaksi pertama? <span className="text-[#C6F432]">Cashback 10%.</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Pakai kode <b className="text-white">LUNASBARU</b> di halaman checkout. Maks. Rp15.000.
            </p>
            <Link href="#layanan" className="btn btn-lime mt-8 !px-8 !py-4 text-lg">Klaim sekarang →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
