import { removedFeature } from "@/lib/removed-feature";

export async function GET() {
  return removedFeature("Subscription reward audits");
}
