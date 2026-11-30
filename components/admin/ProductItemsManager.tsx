"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { addItem, deleteItem, saveItem } from "@/app/admin/actions";
import { useToast } from "./ToastProvider";
import type { DbItem, DbProduct } from "@/lib/queries";

const numOrNull = (s: string) => (s.trim() === "" ? null : Number(s));

function ItemRow({ item }: { item: DbItem }) {
  const toast = useToast();
  const router = useRouter();
  const [label, setLabel] = useState(item.label ?? "");
  const [value, setValue] = useState(item.value == null ? "" : String(item.value));
  const [price, setPrice] = useState(String(item.price));
  const [active, setActive] = useState(item.active);
  const [pending, start] = useTransition();

  const save = () =>
    start(async () => {
      const res = await saveItem({ id: item.id, label, value: numOrNull(value), price: Number(price), active });
      if (res.ok) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    });

  const remove = () => {
    if (!confirm("Hapus item ini?")) return;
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
    <div className="adm-item-row">
      <label className="adm-field">
        <span>Label</span>
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="mis. 86 Diamonds / 30 hari" />
      </label>
      <label className="adm-field">
        <span>Nominal</span>
        <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} placeholder="opsional" />
      </label>
      <label className="adm-field">
        <span>Harga jual</span>
        <input inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} />
      </label>
      <div className="adm-item-actions">
        <label className="adm-check">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          Aktif
        </label>
        <button type="button" className="adm-btn adm-btn-sm" disabled={pending} onClick={save}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
          Simpan
        </button>
        <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" disabled={pending} onClick={remove} aria-label="Hapus item">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export function ProductItemsManager({ product, items }: { product: DbProduct; items: DbItem[] }) {
  const toast = useToast();
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [price, setPrice] = useState("");
  const [pending, start] = useTransition();

  const add = () =>
    start(async () => {
      const res = await addItem({ productId: product.id, label, value: numOrNull(value), price: Number(price) });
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
    <div className="adm-items">
      {items.length === 0 ? (
        <p className="adm-hint">Belum ada nominal untuk produk ini.</p>
      ) : (
        items.map((it) => <ItemRow key={it.id} item={it} />)
      )}

      <div className="adm-item-row adm-item-row-add">
        <label className="adm-field">
          <span>Label</span>
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label item baru" />
        </label>
        <label className="adm-field">
          <span>Nominal</span>
          <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} placeholder="opsional" />
        </label>
        <label className="adm-field">
          <span>Harga jual</span>
          <input inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" />
        </label>
        <div className="adm-item-actions">
          <button type="button" className="adm-btn adm-btn-sm" disabled={pending || price.trim() === ""} onClick={add}>
            {pending ? <Loader2 size={15} className="adm-spin" /> : <Plus size={15} />}
            Tambah
          </button>
        </div>
      </div>
    </div>
  );
}