import { removedFeature } from "@/lib/removed-feature";

export async function POST() {
  return removedFeature("Subscription reward claims");
}
