import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { handleError, HttpError } from "@/lib/api";
import { rateLimit, getClientKey } from "@/lib/ratelimit";
import { freeListingCriteria } from "@/lib/listings";
import { z } from "zod";

const Query = z.object({
  cursor: z.string().optional(),
  take: z.coerce.number().int().min(1).max(50).default(20),
  type: z.enum(["ALL", "VIDEO_VIEW", "SUBSCRIBER"]).default("ALL"),
});

export async function GET(req: NextRequest) {
  try {
    const user = await auth();
    if (!user?.user?.id) throw new HttpError(401, "UNAUTHORIZED", "Sign in required");
    if (!rateLimit(getClientKey(req, user.user.id), 60, 1)) throw new HttpError(429, "RATE_LIMIT", "Too many requests");

    const { searchParams } = new URL(req.url);
    const { cursor, take, type } = Query.parse({
      cursor: searchParams.get("cursor") || undefined,
      take: searchParams.get("take") || undefined,
      type: searchParams.get("type") || "ALL",
    });

    const now = new Date();
    const items = await prisma.campaign.findMany({
      where: {
        ...freeListingCriteria,
        status: "ACTIVE",
        ownerId: { not: user.user.id },
        ...(type !== "ALL" ? { type } : {}),
        OR: [{ startsAt: null }, { startsAt: { lte: now } }],
        AND: [{ OR: [{ endsAt: null }, { endsAt: { gt: now } }] }],
      },
      take: take + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      orderBy: { createdAt: "desc" },
      include: { owner: { select: { name: true, image: true, youtubeChannel: { select: { thumbnailUrl: true, title: true, handle: true } } } } },
    });
    const hasMore = items.length > take;
    const page = hasMore ? items.slice(0, take) : items;
    return NextResponse.json({ items: page, nextCursor: hasMore ? page[page.length - 1]?.id ?? null : null });
  } catch (e) {
    return handleError(e);
  }
}
