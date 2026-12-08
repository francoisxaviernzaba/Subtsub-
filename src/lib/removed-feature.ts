import { NextResponse } from "next/server";

export function removedFeature(feature: string) {
  return NextResponse.json(
    { error: { code: "FEATURE_REMOVED", message: `${feature} has been discontinued.` } },
    { status: 410 },
  );
}
