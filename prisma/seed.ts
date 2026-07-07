import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@goldenyellowtattoo.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@goldenyellowtattoo.com",
      password,
      role: "superadmin",
    },
  });

  console.log("✅ User seed berhasil:", admin.email, `(role: ${admin.role})`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });