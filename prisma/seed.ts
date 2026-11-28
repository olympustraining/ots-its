import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Memulai proses seeding database...");

  // Seed default admin/super-user
  const defaultUsername = "administrator";
  const defaultPhone = "081234567890";
  const defaultEmail = "admin@system.local";
  const plainPassword = "AdminSecurePassword123!";
  const passwordHash = await bcrypt.hash(plainPassword, 10);

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { username: defaultUsername },
        { phone: defaultPhone },
        { email: defaultEmail },
      ],
    },
  });

  if (!existingUser) {
    const user = await prisma.user.create({
      data: {
        username: defaultUsername,
        phone: defaultPhone,
        email: defaultEmail,
        passwordHash,
        isActive: true,
      },
    });

    console.log(`✅ Akun admin default berhasil dibuat:`);
    console.log(`   - Username: ${user.username}`);
    console.log(`   - Phone   : ${user.phone}`);
    console.log(`   - Email   : ${user.email}`);
    console.log(`   - Password: ${plainPassword}`);
  } else {
    console.log("ℹ️  Akun admin default sudah ada, proses seeding dilewati.");
  }

  console.log("🌿 Seeding database selesai!");
}

main()
  .catch((e) => {
    console.error("❌ Error saat seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
