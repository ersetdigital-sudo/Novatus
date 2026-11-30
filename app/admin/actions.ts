"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { signOut } from "@/lib/auth";
import { setOrderStatus, updateProduct } from "@/lib/queries";

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

export async function markOrder(id: string, status: "paid" | "failed"): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Pesanan tidak valid." };

  const ok = await setOrderStatus(id, status);
  if (!ok) return { ok: false, message: "Gagal memperbarui pesanan." };

  revalidatePath("/admin");
  revalidatePath("/admin/transaksi");
  return {
    ok: true,
    message: status === "paid" ? "Pesanan ditandai lunas." : "Pesanan ditandai gagal.",
  };
}

export async function toggleProduct(id: string, active: boolean): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Produk tidak valid." };

  const ok = await updateProduct(id, { active });
  if (!ok) return { ok: false, message: "Gagal memperbarui produk." };

  revalidatePath("/admin/produk");
  return {
    ok: true,
    message: active ? "Produk diaktifkan." : "Produk dinonaktifkan.",
  };
}
