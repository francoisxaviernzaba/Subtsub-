import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { setSettings } from "@/lib/settings";
import { parseJson, handleError, HttpError } from "@/lib/api";

const Body = z.object({
  enforceChannelPermanence: z.boolean().optional(),
}).strict();

export async function POST(req: NextRequest) {
  try {
    const u = await auth();
    if (!u?.user?.id || u.user.role !== "ADMIN") throw new HttpError(403, "FORBIDDEN", "Admins only");
    const body = await parseJson(req, Body);
    const next = await setSettings(body, u.user.id);
    return NextResponse.json({ ok: true, settings: next });
  } catch (e) {
    return handleError(e);
  }
}
