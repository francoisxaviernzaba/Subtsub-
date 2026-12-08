import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { parseJson, handleError, HttpError } from "@/lib/api";
import { freeListingCriteria } from "@/lib/listings";

const Body = z.object({ status: z.enum(["ACTIVE", "PAUSED", "CANCELLED"]) });

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const u = await auth();
    if (!u?.user?.id) throw new HttpError(401, "UNAUTHORIZED", "Sign in required");
    const { status } = await parseJson(req, Body);
    const c = await prisma.campaign.findUnique({ where: { id: params.id } });
    if (!c) throw new HttpError(404, "NOT_FOUND", "Campaign not found");
    if (c.ownerId !== u.user.id) throw new HttpError(403, "FORBIDDEN", "Not your campaign");
    if (
      c.rewardPerAction !== freeListingCriteria.rewardPerAction ||
      c.totalBudget !== freeListingCriteria.totalBudget ||
      c.spentBudget !== freeListingCriteria.spentBudget ||
      c.maxActions !== freeListingCriteria.maxActions ||
      c.completedActions !== freeListingCriteria.completedActions ||
      c.minWatchSeconds !== freeListingCriteria.minWatchSeconds
    ) {
      throw new HttpError(410, "LEGACY_CAMPAIGN", "Reward campaigns have been discontinued");
    }
    await prisma.campaign.update({ where: { id: c.id }, data: { status } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
