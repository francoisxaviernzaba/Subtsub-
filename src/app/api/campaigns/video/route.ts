import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { parseJson, handleError, HttpError } from "@/lib/api";
import { parseVideoId, getVideoById, ytThumbFromVideoId } from "@/lib/youtube";
import { rateLimit, getClientKey } from "@/lib/ratelimit";
import { freeListingCriteria } from "@/lib/listings";

const Body = z.object({
  url: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const u = await auth();
    if (!u?.user?.id) throw new HttpError(401, "UNAUTHORIZED", "Sign in required");
    if (!rateLimit(getClientKey(req, u.user.id), 5, 0.2)) throw new HttpError(429, "RATE_LIMIT", "Slow down");
    const body = await parseJson(req, Body);

    const id = parseVideoId(body.url);
    if (!id) throw new HttpError(400, "BAD_URL", "Invalid video URL");
    const v = await getVideoById(id);
    if (!v) throw new HttpError(404, "NOT_FOUND", "Video not found via YouTube API");

    // Verify ownership: the connected channel must match the video's channel
    const myCh = await prisma.youTubeChannel.findUnique({ where: { userId: u.user.id } });
    if (!myCh) throw new HttpError(400, "NO_YT", "Connect your YouTube channel first");
    if (v.channelId !== myCh.youtubeId) {
      throw new HttpError(403, "NOT_OWNER", "This video does not belong to your connected YouTube channel");
    }

    // Keep one active listing for a video per owner.
    const existing = await prisma.campaign.findFirst({
      where: {
        ...freeListingCriteria,
        ownerId: u.user.id,
        type: "VIDEO_VIEW",
        youtubeVideoId: v.id,
        status: { in: ["ACTIVE", "PAUSED", "PENDING_REVIEW", "DRAFT"] },
      },
      select: { id: true, status: true },
    });
    if (existing) {
      throw new HttpError(
        409,
        "DUPLICATE_CAMPAIGN",
        `You already have a ${existing.status.toLowerCase()} listing for this video. Remove it before creating a new one.`
      );
    }

    const listing = await prisma.campaign.create({
      data: {
        ownerId: u.user.id,
        type: "VIDEO_VIEW",
        status: "ACTIVE",
        youtubeVideoId: v.id,
        title: v.title.slice(0, 200),
        thumbnailUrl: v.thumbnailUrl || ytThumbFromVideoId(v.id),
        rewardPerAction: 0,
        totalBudget: 0,
        spentBudget: 0,
        maxActions: 0,
        completedActions: 0,
        minWatchSeconds: 0,
      },
    });

    await prisma.notification.create({
      data: {
        userId: u.user.id,
        kind: "CAMPAIGN_ACTIVATED",
        title: "Video listing published",
        body: v.title,
        link: "/boost",
      },
    }).catch(() => {});

    return NextResponse.json({ ok: true, listingId: listing.id });
  } catch (e) {
    return handleError(e);
  }
}
