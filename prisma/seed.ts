import { PrismaClient, Role, Gender } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Memulai proses seeding database...");

  // Seed default Superadmin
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
    include: { profile: true },
  });

  if (!existingUser) {
    const user = await prisma.user.create({
      data: {
        username: defaultUsername,
        phone: defaultPhone,
        email: defaultEmail,
        passwordHash,
        role: Role.SUPERADMIN,
        isActive: true,
        profile: {
          create: {
            namaLengkap: "Super Administrator Olympus",
            namaPanggilan: "Admin",
            gender: Gender.MALE,
            namaKontakDarurat: "Internal Support",
            hubunganKontakDarurat: "Tim Operasional",
            nomorKontakDarurat: "081234567899",
            kondisiMedis: [],
          },
        },
      },
    });

    console.log(`✅ Akun Superadmin default dan Profil berhasil dibuat:`);
    console.log(`   - Role    : ${user.role}`);
    console.log(`   - Username: ${user.username}`);
    console.log(`   - Phone   : ${user.phone}`);
    console.log(`   - Password: ${plainPassword}`);
  } else {
    // Pastikan role diset SUPERADMIN jika sebelumnya default
    await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        role: Role.SUPERADMIN,
      },
    });

    // Pastikan profil dibuat jika belum ada
    if (!existingUser.profile) {
      await prisma.profile.create({
        data: {
          userId: existingUser.id,
          namaLengkap: "Super Administrator Olympus",
          namaPanggilan: "Admin",
          gender: Gender.MALE,
          namaKontakDarurat: "Internal Support",
          hubunganKontakDarurat: "Tim Operasional",
          nomorKontakDarurat: "081234567899",
          kondisiMedis: [],
        },
      });
      console.log("✅ Profil akun Superadmin berhasil dilengkapi.");
    }
    console.log("ℹ️  Akun Superadmin sudah ada dan disinkronkan.");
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
