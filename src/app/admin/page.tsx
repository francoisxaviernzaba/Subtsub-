import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { AdminClient } from "@/components/admin-client";
import type { Metadata } from "next";
import { freeListingCriteria } from "@/lib/listings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const u = await auth();
  if (!u?.user?.id) redirect("/login");
  if (u.user.role !== "ADMIN") {
    return (
      <div className="max-w-md mx-auto card p-8 text-center mt-10">
        <h1 className="text-xl font-bold">Access denied</h1>
        <p className="text-sm text-ink-500 mt-2">Admins only.</p>
      </div>
    );
  }
  const settings = await getSettings();
  const [users, campaigns] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { youtubeChannel: true } }),
    prisma.campaign.findMany({ where: freeListingCriteria, orderBy: { createdAt: "desc" }, take: 50, include: { owner: { select: { name: true, email: true } } } }),
  ]);
  return (
    <AdminClient
      settings={settings}
      users={users.map((x: any) => ({ id: x.id, email: x.email, name: x.name, role: x.role, status: x.status, createdAt: x.createdAt.toISOString(), updatedAt: x.updatedAt?.toISOString() ?? null, lastSeenAt: x.lastSeenAt?.toISOString() ?? null, bio: x.bio, publicProfile: x.publicProfile, yt: x.youtubeChannel ? { title: x.youtubeChannel.title, handle: x.youtubeChannel.handle, thumb: x.youtubeChannel.thumbnailUrl, subscriberCount: x.youtubeChannel.subscriberCount, verified: x.youtubeChannel.verified } : null }))}
      campaigns={campaigns.map((c: any) => ({ id: c.id, ownerId: c.ownerId, ownerEmail: c.owner.email, type: c.type, status: c.status, title: c.title, createdAt: c.createdAt.toISOString() }))}
    />
  );
}
