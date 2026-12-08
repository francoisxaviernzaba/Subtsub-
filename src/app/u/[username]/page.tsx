import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PublicProfilePage({ params }: { params: { username: string } }) {
  const user = await prisma.user.findFirst({
    where: { username: params.username },
    select: {
      id: true,
      name: true,
      image: true,
      bio: true,
      publicProfile: true,
      youtubeChannel: {
        select: { youtubeId: true, title: true, handle: true, thumbnailUrl: true },
      },
    },
  });

  if (!user || !user.publicProfile) {
    notFound();
  }

  const [activeListings, videoListings] = await Promise.all([
    prisma.campaign.count({ where: { ownerId: user.id, status: "ACTIVE" } }),
    prisma.campaign.count({ where: { ownerId: user.id, type: "VIDEO_VIEW", status: "ACTIVE" } }),
  ]);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="card p-6">
        <div className="flex items-start gap-4">
          <div className="size-16 rounded-full overflow-hidden bg-[rgb(var(--border))] flex-shrink-0">
            {user.image ? <img src={user.image} alt="" className="size-full object-cover" /> : <div className="size-full grid place-items-center text-2xl font-bold">{(user.name || "U")[0]?.toUpperCase()}</div>}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold">{user.name}</h1>
            {user.bio && <p className="text-sm text-ink-500 mt-1">{user.bio}</p>}
            {user.youtubeChannel && (
              <div className="mt-2 flex items-center gap-2 chip">
                {user.youtubeChannel.thumbnailUrl && <img src={user.youtubeChannel.thumbnailUrl} alt="" className="size-4 rounded-full" />}
                {user.youtubeChannel.title}
              </div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="text-center">
            <div className="text-lg font-extrabold">{activeListings}</div>
            <div className="text-xs text-ink-500">Active listings</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-extrabold">{videoListings}</div>
            <div className="text-xs text-ink-500">Video listings</div>
          </div>
        </div>
        {user.youtubeChannel && (
          <a
            href={`https://www.youtube.com/channel/${user.youtubeChannel.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-4"
          >
            View YouTube channel
          </a>
        )}
      </div>
      <div className="text-center"><Link href="/s2s" className="text-sm text-brand-600 hover:underline">Browse creator listings</Link></div>
    </div>
  );
}
