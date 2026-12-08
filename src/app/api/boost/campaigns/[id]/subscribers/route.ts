import { removedFeature } from "@/lib/removed-feature";

export async function GET() {
  return removedFeature("Campaign subscriber reports");
}
