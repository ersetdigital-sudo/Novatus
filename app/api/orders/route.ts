import { NextResponse } from "next/server";
import { SVC } from "@/lib/novatus";
import { BRAND_SLUG, PRODUCT_SLUG } from "@/lib/slugs";
import { createSupabaseServer } from "@/lib/supabase/server";

type Body = {
  svc?: string;
  itemId?: string;
  target?: string;
  choice?: string | null;
  discount?: number;
};

type RpcOrder = {
  invoice: string;
  item_label: string;
  amount: number;
  fee: number;
  total: number;
  created_at: string;
  status: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Body tidak valid" }, { status: 400 });
  }

  if (!body.svc || !body.itemId || !body.target) {
    return NextResponse.json({ error: "Data pesanan kurang" }, { status: 400 });
  }

  const productSlug = PRODUCT_SLUG[body.svc];
  if (!productSlug) {
    return NextResponse.json({ error: "Layanan tidak dikenal" }, { status: 400 });
  }

  const supabase = createSupabaseServer();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase belum dikonfigurasi" }, { status: 500 });
  }

  const discount = Math.max(0, Math.min(15000, Number(body.discount ?? 0)));
  const { data, error } = await supabase.rpc("create_order", {
    p_brand_slug: BRAND_SLUG,
    p_product_slug: productSlug,
    p_item_id: body.itemId,
    p_target: body.target,
    p_target2: null,
    p_choice: body.choice ?? null,
    p_discount: discount,
  });

  const payload = data as { order?: RpcOrder } | null;
  const order = payload?.order;
  if (error || !order) {
    return NextResponse.json({ error: error?.message ?? "Gagal membuat pesanan" }, { status: 400 });
  }

  return NextResponse.json({
    id: order.invoice,
    svc: body.svc,
    svcName: SVC[body.svc]?.n ?? body.svc,
    sub: body.choice ?? null,
    num: body.target,
    item: order.item_label,
    price: Number(order.amount),
    fee: Number(order.fee),
    cust: null,
    pay: { id: "qris", n: "QRIS", fee: 0 },
    disc: discount,
    total: Number(order.total),
    created: new Date(order.created_at).getTime(),
    paid: 0,
    status: order.status,
  });
}
