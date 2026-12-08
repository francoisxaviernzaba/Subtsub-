import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removedFeature } from "@/lib/removed-feature";
import { handleError, HttpError } from "@/lib/api";

export async function GET() {
  return removedFeature("Campaign details");
}

export async function PATCH() {
  return removedFeature("Admin campaign edits");
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await auth();
    if (!user?.user?.id || user.user.role !== "ADMIN") throw new HttpError(403, "FORBIDDEN", "Admins only");
    const listing = await prisma.campaign.update({
      where: { id: params.id },
      data: { status: "CANCELLED" },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, listingId: listing.id });
  } catch (error) {
    return handleError(error);
  }
}
