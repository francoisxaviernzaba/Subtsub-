import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removedFeature } from "@/lib/removed-feature";
import { handleError, HttpError } from "@/lib/api";
import { freeListingCriteria } from "@/lib/listings";

export async function GET() {
  try {
    const user = await auth();
    if (!user?.user?.id || user.user.role !== "ADMIN") throw new HttpError(403, "FORBIDDEN", "Admins only");
    const listings = await prisma.campaign.findMany({
      where: freeListingCriteria,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { owner: { select: { email: true } } },
    });
    return NextResponse.json({
      listings: listings.map((listing) => ({
        id: listing.id,
        ownerId: listing.ownerId,
        ownerEmail: listing.owner.email,
        type: listing.type,
        status: listing.status,
        title: listing.title,
        createdAt: listing.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST() {
  return removedFeature("Admin-created campaigns");
}
