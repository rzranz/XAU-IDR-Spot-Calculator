import { fetchLiveGoldPrice } from "@/lib/goldService";
import { SpotCalculatorApp } from "@/components/SpotCalculatorApp";

export default async function HomePage() {
  let initialData = null;
  try {
    initialData = await fetchLiveGoldPrice({ next: { revalidate: 900 } });
  } catch {
    initialData = null;
  }

  return <SpotCalculatorApp initialData={initialData} />;
}
