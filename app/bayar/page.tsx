import { getSettings } from "@/lib/queries";
import BayarClient from "./BayarClient";

export const dynamic = "force-dynamic";

export default async function BayarPage() {
  const settings = await getSettings();
  return (
    <BayarClient
      qrisImage={settings.qris_image_url || "/img/qris_barcode_only.png"}
      qrisNote={settings.qris_note}
    />
  );
}