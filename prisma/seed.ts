// Seed: creates an admin and a couple of demo campaigns for local exploration.
// In production, remove or guard this. Run with: pnpm db:seed

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding...");

  // Ensure config exists
  const { setSettings } = await import("../src/lib/settings");
  await setSettings({});

  // Create admin
  const adminEmail = "admin@sub2sub.local";
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: "Admin",
        role: "ADMIN",
        status: "ACTIVE",
        emailVerified: new Date(),
      },
    });
    console.log(`Created admin ${adminEmail}`);
  } else {
    console.log(`Admin exists: ${adminEmail}`);
  }

  // Note: creating real campaigns requires a connected YouTube channel.
  // In dev, create a fake channel + sample campaigns directly so the UI has data.
  const owner = await prisma.user.upsert({
    where: { email: "creator@sub2sub.local" },
    update: {},
    create: {
      email: "creator@sub2sub.local",
      name: "Demo Creator",
      role: "USER",
      status: "ACTIVE",
      emailVerified: new Date(),
    },
  });

  await prisma.youTubeChannel.upsert({
    where: { userId: owner.id },
    update: {},
    create: {
      userId: owner.id,
      youtubeId: "UC_demo_channel_id_xx",
      handle: "democreator",
      title: "Demo Creator Channel",
      description: "Seeded demo channel",
      thumbnailUrl: "https://yt3.ggpht.com/placeholder/photo.jpg",
      verified: true,
      verifiedAt: new Date(),
    },
  });

  // Sample free listings for local exploration.
  const ccount = await prisma.campaign.count({ where: { ownerId: owner.id } });
  if (ccount === 0) {
    await prisma.campaign.createMany({
      data: [
        {
          ownerId: owner.id,
          type: "VIDEO_VIEW",
          status: "ACTIVE",
          youtubeVideoId: "dQw4w9WgXcQ",
          title: "Demo Video — Free listing",
          thumbnailUrl: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
          rewardPerAction: 0,
          totalBudget: 0,
          spentBudget: 0,
          maxActions: 0,
          completedActions: 0,
          minWatchSeconds: 0,
        },
        {
          ownerId: owner.id,
          type: "SUBSCRIBER",
          status: "ACTIVE",
          youtubeChannelId: "UC_demo_channel_id_xx",
          title: "@democreator — Free channel listing",
          thumbnailUrl: "https://yt3.ggpht.com/placeholder/photo.jpg",
          rewardPerAction: 0,
          totalBudget: 0,
          spentBudget: 0,
          maxActions: 0,
          completedActions: 0,
        },
      ],
    });
    console.log("Created sample campaigns");
  }

  console.log("Done.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
