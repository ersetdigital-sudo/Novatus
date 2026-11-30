import { Package } from "lucide-react";
import { adminProducts } from "@/lib/queries";
import { PageHero } from "@/components/admin/PageHero";
import { ProductToggle } from "@/components/admin/ProductToggle";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await adminProducts();
  const active = products.filter((product) => product.active).length;

  return (
    <div className="adm-page">
      <PageHero
        icon={Package}
        title="Produk & Harga"
        subtitle="Atur layanan dan status tampil di storefront"
        actions={<span className="adm-label">{active} aktif · {products.length} total</span>}
      />

      <div className="adm-grid adm-grid-3">
        {products.map((product) => (
          <div key={product.id} className="adm-card">
            <div className="adm-flex" style={{ alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div>
                <b>{product.name}</b>
                <div className="adm-label" style={{ marginTop: 4 }}>
                  {product.category} · {product.slug}
                </div>
              </div>
              <span className={product.active ? "adm-mini-badge" : "adm-mini-badge is-off"}>
                {product.active ? "Aktif" : "Nonaktif"}
              </span>
            </div>

            <div style={{ marginTop: 16 }}>
              <ProductToggle id={product.id} active={product.active} />
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 ? <p className="adm-hint">Belum ada produk untuk brand ini.</p> : null}

      <p className="adm-hint" style={{ marginTop: 20 }}>
        Harga nominal tersimpan di <code>product_items</code>; ubah lewat seed katalog agar konsisten dengan{" "}
        <code>office/catalog.json</code>.
      </p>
    </div>
  );
}
