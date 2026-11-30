import { Fragment } from "react";

const LABELS = ["Pilih Produk", "Ringkasan", "Pembayaran", "Selesai"];

export default function Steps({ on }: { on: number }) {
  return (
    <div className="flex items-center gap-2 md:gap-4 overflow-x-auto">
      {LABELS.map((label, index) => {
        const number = index + 1;
        const state = on > number ? "done" : on === number ? "on" : "";
        return (
          <Fragment key={label}>
            <div className={`step ${state}`}>
              <b>{on > number ? "✓" : number}</b>
              <span className={on === number ? "" : "max-md:hidden"}>{label}</span>
            </div>
            {index < 3 ? <div className="h-px w-6 md:w-10 bg-slate-300" /> : null}
          </Fragment>
        );
      })}
    </div>
  );
}
