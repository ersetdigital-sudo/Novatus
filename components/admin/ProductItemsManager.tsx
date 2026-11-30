"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Loader2, Plus, Trash2 } from "lucide-react";
import { addItem, deleteItem, saveItem } from "@/app/admin/actions";
import { useToast } from "./ToastProvider";
import type { DbItem, DbProduct } from "@/lib/queries";

// Format angka gaya Indonesia: 11500 -> "11.500"
function fmt(s: string) {
  const digits = s.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// "11.500" -> 11500, "" -> null
function toNum(s: string): number | null {
  const digits = s.replace(/\D/g, "");
  return digits === "" ? null : Number(digits);
}

function PriceRow({ item }: { item: DbItem }) {
  const toast = useToast();
  const router = useRouter();
  const [label, setLabel] = useState(item.label ?? "");
  const [value, setValue] = useState(item.value == null ? "" : fmt(String(item.value)));
  const [price, setPrice] = useState(fmt(String(item.price)));
  const [active, setActive] = useState(item.active);
  const [pending, start] = useTransition();

  const save = () =>
    start(async () => {
      const res = await saveItem({ id: item.id, label, value: toNum(value), price: toNum(price) ?? 0, active });
      if (res.ok) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    });

  const remove = () => {
    if (!confirm("Hapus nominal ini?")) return;
    start(async () => {
      const res = await deleteItem(item.id);
      if (res.ok) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    });
  };

  return (
    <div className={`adm-price-row${active ? "" : " is-off"}`}>
      <input className="adm-price-input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label / nama item" />
      <input
        className="adm-price-input adm-price-num"
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(fmt(e.target.value))}
        placeholder="—"
      />
      <input
        className="adm-price-input adm-price-num"
        inputMode="numeric"
        value={price}
        onChange={(e) => setPrice(fmt(e.target.value))}
        placeholder="0"
      />
      <label className="adm-price-status" title="Tampilkan item ini">
        <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
        <span>{active ? "Aktif" : "Off"}</span>
      </label>
      <div className="adm-price-actions">
        <button
          type="button"
          className="adm-price-icon"
          onClick={save}
          disabled={pending || price.trim() === ""}
          aria-label="Simpan"
          title="Simpan"
        >
          {pending ? <Loader2 size={16} className="adm-spin" /> : <Check size={16} />}
        </button>
        <button type="button" className="adm-price-icon is-danger" onClick={remove} disabled={pending} aria-label="Hapus" title="Hapus">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export function ProductItemsManager({ product, items }: { product: DbProduct; items: DbItem[] }) {
  const toast = useToast();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [price, setPrice] = useState("");
  const [pending, start] = useTransition();

  const add = () =>
    start(async () => {
      const res = await addItem({ productId: product.id, label, value: toNum(value), price: toNum(price) ?? 0 });
      if (res.ok) {
        toast.success(res.message);
        setLabel("");
        setValue("");
        setPrice("");
        router.refresh();
      } else {
        toast.error(res.message);
      }
    });

  return (
    <div className="adm-price-editor">
      <button type="button" className="adm-price-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <ChevronDown size={16} className={open ? "is-open" : undefined} />
        Kelola nominal
        <span className="adm-price-count">{items.length}</span>
      </button>

      {open ? (
        <div className="adm-price-body">
          <div className="adm-price-table">
            <div className="adm-price-head">
              <span>Label</span>
              <span className="adm-price-num">Nominal (Rp)</span>
              <span className="adm-price-num">Harga (Rp)</span>
              <span>Status</span>
              <span style={{ textAlign: "right" }}>Aksi</span>
            </div>

            {items.length === 0 ? (
              <div className="adm-price-row">
                <span className="adm-hint" style={{ gridColumn: "1 / -1" }}>
                  Belum ada nominal untuk produk ini.
                </span>
              </div>
            ) : (
              items.map((item) => <PriceRow key={item.id} item={item} />)
            )}
          </div>

          <div className="adm-price-add">
            <input className="adm-price-input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label baru" />
            <input
              className="adm-price-input adm-price-num"
              inputMode="numeric"
              value={value}
              onChange={(e) => setValue(fmt(e.target.value))}
              placeholder="—"
            />
            <input
              className="adm-price-input adm-price-num"
              inputMode="numeric"
              value={price}
              onChange={(e) => setPrice(fmt(e.target.value))}
              placeholder="0"
            />
            <button type="button" className="adm-btn adm-btn-sm" onClick={add} disabled={pending || price.trim() === ""}>
              {pending ? <Loader2 size={15} className="adm-spin" /> : <Plus size={15} />}
              Tambah
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}