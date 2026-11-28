import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Memulai proses seeding database...");

  // Seed default Superadmin (Staf: Cukup di tabel User saja, tidak butuh MemberProfile)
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
        name: "Super Administrator",
        username: defaultUsername,
        phone: defaultPhone,
        email: defaultEmail,
        passwordHash,
        role: Role.SUPERADMIN,
        isActive: true,
      },
    });

    console.log(`✅ Akun Superadmin default berhasil dibuat (tanpa MemberProfile):`);
    console.log(`   - Name    : ${user.name}`);
    console.log(`   - Role    : ${user.role}`);
    console.log(`   - Username: ${user.username}`);
    console.log(`   - Phone   : ${user.phone}`);
    console.log(`   - Password: ${plainPassword}`);
  } else {
    // Sinkronkan nama dan role Superadmin
    await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        name: "Super Administrator",
        role: Role.SUPERADMIN,
      },
    });
    console.log("ℹ️  Akun Superadmin disinkronkan ke role SUPERADMIN dengan nama 'Super Administrator'.");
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
