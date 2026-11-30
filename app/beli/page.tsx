import { unstable_cache } from "next/cache";
import BuyForm from "./BuyForm";
import { SVC } from "@/lib/novatus";
import { getServices } from "@/lib/services";

const getCachedServices = unstable_cache(getServices, ["novatus-services"], {
  revalidate: 60,
  tags: ["novatus-services"],
});

export const dynamic = "force-dynamic";

export default async function BeliPage({
  searchParams,
}: {
  searchParams: Promise<{ l?: string; n?: string }>;
}) {
  const { l, n } = await searchParams;
  const initialKey = l && SVC[l] ? l : "pulsa";
  const services = await getCachedServices();
  return <BuyForm initialKey={initialKey} initialNum={n ?? ""} services={services} />;
}
