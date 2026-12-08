import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { BoostClient } from "@/components/boost-client";
import { freeListingCriteria } from "@/lib/listings";

export const dynamic = "force-dynamic";

export default async function BoostPage() {
  const u = await auth();
  if (!u?.user?.id) return null;
  const yt = await prisma.youTubeChannel.findUnique({ where: { userId: u.user.id } });
  const listings = await prisma.campaign.findMany({
    where: { ownerId: u.user.id, ...freeListingCriteria },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My listings</h1>
        <p className="text-sm text-ink-500">List a video or your connected channel for free. Listings are for discovery and do not guarantee engagement.</p>
      </div>
      <BoostClient
        connected={!!yt}
        youtube={yt ? { id: yt.id, youtubeId: yt.youtubeId, title: yt.title, handle: yt.handle, thumbnailUrl: yt.thumbnailUrl } : null}
        listings={listings.map((c) => ({
          id: c.id,
          type: c.type as "VIDEO_VIEW" | "SUBSCRIBER",
          status: c.status,
          title: c.title,
          createdAt: c.createdAt.toISOString(),
          youtubeVideoId: c.youtubeVideoId,
          youtubeChannelId: c.youtubeChannelId,
          thumbnailUrl: c.thumbnailUrl,
        }))}
      />
    </div>
  );
}
