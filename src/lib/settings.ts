import { prisma } from "./db";

export type Settings = {
  adminEmails: string[];
  enforceChannelPermanence: boolean;
};

const DEFAULTS: Settings = {
  adminEmails: (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean),
  enforceChannelPermanence: true,
};

export async function getSettings(): Promise<Settings> {
  const rows = await prisma.systemSetting.findMany();
  const merged: Settings = { ...DEFAULTS };
  for (const r of rows) {
    if (r.key === "config") {
      try {
        const parsed = JSON.parse(r.value);
        if (typeof parsed.enforceChannelPermanence === "boolean") {
          merged.enforceChannelPermanence = parsed.enforceChannelPermanence;
        }
      } catch {
        throw new Error("Stored platform settings are invalid JSON");
      }
    }
  }
  return merged;
}

export async function setSettings(patch: Partial<Settings>, adminId?: string): Promise<Settings> {
  const current = await getSettings();
  const next: Settings = { ...current, ...patch };
  await prisma.systemSetting.upsert({
    where: { key: "config" },
    create: { key: "config", value: JSON.stringify(next), updatedBy: adminId },
    update: { value: JSON.stringify(next), updatedBy: adminId },
  });
  if (adminId) {
    await prisma.adminAction.create({
      data: {
        adminId,
        action: "UPDATE_SETTINGS",
        payload: JSON.stringify(patch),
      },
    });
  }
  return next;
}
