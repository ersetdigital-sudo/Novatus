import BuyForm from "./BuyForm";
import { SVC } from "@/lib/novatus";

export default async function BeliPage({
  searchParams,
}: {
  searchParams: Promise<{ l?: string; n?: string }>;
}) {
  const { l, n } = await searchParams;
  const initialKey = l && SVC[l] ? l : "pulsa";
  return <BuyForm initialKey={initialKey} initialNum={n ?? ""} />;
}
