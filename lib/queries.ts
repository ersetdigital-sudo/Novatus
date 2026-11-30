import { BRAND_SLUG, supabaseConfigured } from "./supabase/env";
import { createClient } from "./supabase/server";

export type DbProduct = {
  id: string;
  brand_id: string;
  slug: string;
  name: string;
  publisher: string | null;
  category: string;
  kind: string;
  unit: string;
  id_label: string;
  id2_label: string | null;
  choice_label: string | null;
  choices: string[];
  money: boolean;
  txt: boolean;
  image_url: string | null;
  active: boolean;
  sort: number;
};

export type DbOrder = {
  id: string;
  invoice: string;
  brand_id: string;
  product_id: string | null;
  product_slug: string;
  product_name: string;
  item_id: string | null;
  item_label: string;
  target: string;
  target2: string | null;
  choice: string | null;
  amount: number;
  fee: number;
  unique_code: number;
  total: number;
  status: "pending" | "paid" | "failed" | "expired";
  qris_ref: string | null;
  created_at: string;
};

export type DbItem = {
  id: string;
  product_id: string;
  label: string;
  value: number | null;
  price: number;
  position: number;
  active: boolean;
};

export type Settings = { qris_image_url: string; qris_note: string };

export type PublicBrand = {
  name: string;
  domain: string | null;
  logo_url: string | null;
  primary_color: string;
  tagline: string | null;
};

const DEFAULT_BRAND: PublicBrand = {
  name: "Novatus",
  domain: "novatus.vercel.app",
  logo_url: null,
  primary_color: "#C6F432",
  tagline: "Bayar tagihan & isi ulang, lebih hemat",
};

const DEFAULT_SETTINGS: Settings = {
  qris_image_url: "/img/qris_barcode_only.png",
  qris_note: "",
};

async function brandId() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("brands")
    .select("id")
    .eq("slug", BRAND_SLUG)
    .eq("status", "active")
    .maybeSingle();
  return { supabase, id: (data?.id as string | undefined) ?? null };
}

export async function getBrandPublic(): Promise<PublicBrand> {
  if (!supabaseConfigured) return DEFAULT_BRAND;
  try {
    const { supabase, id } = await brandId();
    if (!id) return DEFAULT_BRAND;
    const { data } = await supabase
      .from("brands")
      .select("name, domain, logo_url, primary_color, tagline")
      .eq("id", id)
      .maybeSingle();
    const brand = (data ?? {}) as Partial<PublicBrand>;
    return {
      name: brand.name ?? DEFAULT_BRAND.name,
      domain: brand.domain ?? DEFAULT_BRAND.domain,
      logo_url: brand.logo_url ?? null,
      primary_color: brand.primary_color ?? DEFAULT_BRAND.primary_color,
      tagline: brand.tagline ?? DEFAULT_BRAND.tagline,
    };
  } catch {
    return DEFAULT_BRAND;
  }
}

export async function getSettings(): Promise<Settings> {
  if (!supabaseConfigured) return DEFAULT_SETTINGS;
  try {
    const { supabase, id } = await brandId();
    if (!id) return DEFAULT_SETTINGS;
    const { data } = await supabase
      .from("settings")
      .select("qris_image_url, qris_note")
      .eq("brand_id", id)
      .maybeSingle();
    return {
      qris_image_url: data?.qris_image_url ?? DEFAULT_SETTINGS.qris_image_url,
      qris_note: data?.qris_note ?? DEFAULT_SETTINGS.qris_note,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function adminProducts(): Promise<DbProduct[]> {
  const { supabase, id } = await brandId();
  if (!id) return [];
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("brand_id", id)
    .order("sort", { ascending: true });
  return (data ?? []) as DbProduct[];
}

export async function adminOrders(): Promise<DbOrder[]> {
  const { supabase, id } = await brandId();
  if (!id) return [];
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("brand_id", id)
    .order("created_at", { ascending: false })
    .limit(200);
  return (data ?? []) as DbOrder[];
}

export async function adminSettings(): Promise<Settings> {
  return getSettings();
}

export async function setOrderStatus(orderId: string, status: "paid" | "failed", qrisRef?: string) {
  const { supabase, id } = await brandId();
  if (!id) return false;
  const { data, error } = await supabase
    .from("orders")
    .update({ status, qris_ref: qrisRef || null })
    .eq("id", orderId)
    .eq("brand_id", id)
    .eq("status", "pending")
    .select("id");
  return !error && (data?.length ?? 0) === 1;
}

export async function updateProduct(productId: string, patch: { price?: number; active?: boolean }) {
  const { supabase, id } = await brandId();
  if (!id) return false;

  if (typeof patch.active === "boolean") {
    const { error } = await supabase
      .from("products")
      .update({ active: patch.active })
      .eq("id", productId)
      .eq("brand_id", id);
    if (error) return false;
  }

  if (typeof patch.price === "number") {
    const { data: items } = await supabase
      .from("product_items")
      .select("id")
      .eq("product_id", productId)
      .order("position", { ascending: true })
      .limit(1);
    const item = items?.[0];
    if (item) {
      const { error } = await supabase.from("product_items").update({ price: patch.price }).eq("id", item.id);
      if (error) return false;
    }
  }

  return true;
}

export async function saveSettings(s: Settings) {
  const { supabase, id } = await brandId();
  if (!id) return false;
  const { error } = await supabase
    .from("settings")
    .upsert({ brand_id: id, ...s, updated_at: new Date().toISOString() });
  return !error;
}

export async function adminProductItems(productIds: string[]): Promise<DbItem[]> {
  if (!productIds.length) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("product_items")
    .select("id, product_id, label, value, price, position, active")
    .in("product_id", productIds)
    .order("position", { ascending: true });
  return (data ?? []) as DbItem[];
}

export async function saveProductItem(patch: { id: string; label: string; value: number | null; price: number; active: boolean }) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("product_items")
    .update({ label: patch.label, value: patch.value, price: patch.price, active: patch.active })
    .eq("id", patch.id);
  return !error;
}

export async function addProductItem(input: { productId: string; label: string; value: number | null; price: number }) {
  const supabase = await createClient();
  const { data: last } = await supabase
    .from("product_items")
    .select("position")
    .eq("product_id", input.productId)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();
  const position = ((last?.position as number | undefined) ?? -1) + 1;
  const { data, error } = await supabase
    .from("product_items")
    .insert({
      product_id: input.productId,
      label: input.label,
      value: input.value,
      price: input.price,
      position,
      active: true,
    })
    .select("id, product_id, label, value, price, position, active")
    .single();
  if (error || !data) return null;
  return data as DbItem;
}

export async function deleteProductItem(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("product_items").delete().eq("id", id);
  return !error;
}
