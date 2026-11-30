import { SVC, rp, type Item, type Service } from "./novatus";
import { BRAND_SLUG, PRODUCT_SLUG } from "./slugs";
import { createSupabaseServer } from "./supabase/server";

type DbItem = {
  id: string;
  product_id: string;
  label: string;
  value: number | null;
  price: number;
  position: number;
};

function subtitleFor(key: string) {
  if (key === "pulsa") return "Semua operator";
  if (key === "pln") return "Token listrik";
  if (key === "ewallet") return "Saldo";
  if (key === "game") return "Instan";
  return "";
}

export async function getServices(): Promise<Record<string, Service>> {
  const supabase = createSupabaseServer();
  if (!supabase) return SVC;

  try {
    const { data: brand } = await supabase.from("brands").select("id").eq("slug", BRAND_SLUG).maybeSingle();
    if (!brand) return SVC;

    const { data: products } = await supabase
      .from("products")
      .select("id, slug")
      .eq("brand_id", brand.id)
      .eq("active", true);

    const { data: rows } = await supabase
      .from("product_items")
      .select("id, product_id, label, value, price, position")
      .eq("active", true)
      .order("position", { ascending: true });

    const items = (rows ?? []) as DbItem[];
    const result: Record<string, Service> = { ...SVC };

    for (const [key, slug] of Object.entries(PRODUCT_SLUG)) {
      const product = products?.find((row) => row.slug === slug);
      if (!product) continue;

      const dbItems = items.filter((item) => item.product_id === product.id);
      if (!dbItems.length) continue;

      const base = SVC[key];

      if (base.type === "bill") {
        const first = dbItems[0];
        result[key] = {
          ...base,
          bill: {
            name: base.bill?.name ?? "Pelanggan",
            per: first.label || base.bill?.per || "-",
            amt: Number(first.price),
            fee: 0,
          },
          billItemId: first.id,
        };
        continue;
      }

      result[key] = {
        ...base,
        items: dbItems.map((item) => {
          const label = item.label?.trim() || rp(Number(item.value));
          const mapped: Item = {
            id: item.id,
            l: label,
            s: subtitleFor(key),
            p: Number(item.price),
          };
          return mapped;
        }),
      };
    }

    return result;
  } catch {
    return SVC;
  }
}
