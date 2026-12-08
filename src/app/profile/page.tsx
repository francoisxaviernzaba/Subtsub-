import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Users, Eye, Video, Rocket } from "lucide-react";
import Link from "next/link";
import { formatHandle } from "@/lib/format-handle";
import { freeListingCriteria } from "@/lib/listings";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const u = await auth();
  if (!u?.user?.id) return null;
  const user = await prisma.user.findUnique({ where: { id: u.user.id } });
  const yt = await prisma.youTubeChannel.findUnique({ where: { userId: u.user.id } });
  const [totalListings, activeListings, videoListings] = await Promise.all([
    prisma.campaign.count({ where: { ownerId: u.user.id, status: { not: "CANCELLED" }, ...freeListingCriteria } }),
    prisma.campaign.count({ where: { ownerId: u.user.id, status: "ACTIVE", ...freeListingCriteria } }),
    prisma.campaign.count({ where: { ownerId: u.user.id, type: "VIDEO_VIEW", status: { not: "CANCELLED" }, ...freeListingCriteria } }),
  ]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
        <div className="size-20 rounded-2xl overflow-hidden bg-[rgb(var(--border))] flex-shrink-0">
          {user?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className="size-full object-cover" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold">{user?.name || "User"}</h1>
          <div className="text-sm text-ink-500">{user?.email}</div>
          {user?.username && <div className="text-xs text-ink-500">@{user.username}</div>}
          {yt && (
            <div className="mt-2 inline-flex items-center gap-2 chip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {yt.thumbnailUrl && <img src={yt.thumbnailUrl} alt="" className="size-4 rounded-full" />}
              Connected: {yt.title} {formatHandle(yt.handle) && <span className="text-ink-500">{formatHandle(yt.handle)}</span>}
            </div>
          )}
        </div>
        <Link href="/settings#youtube" className="btn btn-outline">Manage YouTube</Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: "Total listings", value: totalListings, icon: Users },
          { label: "Active listings", value: activeListings, icon: Eye },
          { label: "Video listings", value: videoListings, icon: Video },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4">
              <div className="inline-flex size-9 rounded-lg bg-gradient-to-br from-brand-500 to-rose-500 text-white items-center justify-center"><Icon size={18} /></div>
              <div className="mt-2 text-xl font-extrabold">{stat.value}</div>
              <div className="text-xs text-ink-500">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Link href="/boost" className="card p-4 flex items-center gap-3 hover:shadow-soft">
          <Rocket className="text-brand-500" />
          <div>
            <div className="font-semibold">Manage listings</div>
            <div className="text-xs text-ink-500">Create or update your listings</div>
          </div>
        </Link>
        <Link href="/s2s" className="card p-4 flex items-center gap-3 hover:shadow-soft">
          <Eye className="text-ink-500" />
          <div>
            <div className="font-semibold">Discover creators</div>
            <div className="text-xs text-ink-500">Browse the directory</div>
          </div>
        </Link>
        <Link href="/settings#youtube" className="card p-4 flex items-center gap-3 hover:shadow-soft">
          <Users className="text-ink-500" />
          <div>
            <div className="font-semibold">YouTube channel</div>
            <div className="text-xs text-ink-500">{yt ? "Manage connection" : "Connect a channel"}</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
