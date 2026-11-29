import { PrismaClient, Role, Gender } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Memulai proses seeding database Olympus Training System (OTS-ITS)...");

  // =========================================================================
  // 1. SEED AKUN SUPERADMIN (1 Akun)
  // Karakteristik: Cukup di tabel `users` saja, TIDAK memiliki `member_profiles`.
  // =========================================================================
  const adminPasswordPlain = "AdminPassword123!";
  const adminPasswordHash = await bcrypt.hash(adminPasswordPlain, 10);

  const adminData = {
    name: "Super Administrator",
    username: "admin",
    phone: "081234567890",
    email: "admin@olympus.its.ac.id",
    passwordHash: adminPasswordHash,
    role: Role.SUPERADMIN,
    isActive: true,
  };

  const adminUser = await prisma.user.upsert({
    where: { phone: adminData.phone },
    update: {
      name: adminData.name,
      username: adminData.username,
      email: adminData.email,
      passwordHash: adminData.passwordHash,
      role: adminData.role,
      isActive: true,
    },
    create: adminData,
  });

  console.log("✅ [1/4] Akun Superadmin berhasil disiapkan:");
  console.log(`   - Nama    : ${adminUser.name}`);
  console.log(`   - Role    : ${adminUser.role}`);
  console.log(`   - Username: ${adminUser.username}`);
  console.log(`   - WhatsApp: ${adminUser.phone}`);
  console.log(`   - Email   : ${adminUser.email}`);
  console.log(`   - Password: ${adminPasswordPlain}`);

  // =========================================================================
  // 2. SEED AKUN COACH (1 Akun)
  // Karakteristik: Cukup di tabel `users` saja, TIDAK memiliki `member_profiles`.
  // =========================================================================
  const coachPasswordPlain = "CoachPassword123!";
  const coachPasswordHash = await bcrypt.hash(coachPasswordPlain, 10);

  const coachData = {
    name: "Coach Budi Santoso",
    username: "coach.budi",
    phone: "081234567891",
    email: "coach.budi@olympus.its.ac.id",
    passwordHash: coachPasswordHash,
    role: Role.COACH,
    isActive: true,
  };

  const coachUser = await prisma.user.upsert({
    where: { phone: coachData.phone },
    update: {
      name: coachData.name,
      username: coachData.username,
      email: coachData.email,
      passwordHash: coachData.passwordHash,
      role: coachData.role,
      isActive: true,
    },
    create: coachData,
  });

  console.log("\n✅ [2/4] Akun Coach berhasil disiapkan:");
  console.log(`   - Nama    : ${coachUser.name}`);
  console.log(`   - Role    : ${coachUser.role}`);
  console.log(`   - Username: ${coachUser.username}`);
  console.log(`   - WhatsApp: ${coachUser.phone}`);
  console.log(`   - Email   : ${coachUser.email}`);
  console.log(`   - Password: ${coachPasswordPlain}`);

  // =========================================================================
  // 3. SEED AKUN MEMBER 1 (User Pria - Dimas Pratama)
  // Karakteristik: Tabel `users` + Relasi 1-to-1 Wajib ke `member_profiles`.
  // =========================================================================
  const member1PasswordPlain = "MemberPassword123!";
  const member1PasswordHash = await bcrypt.hash(member1PasswordPlain, 10);

  const member1Data = {
    name: "Dimas Pratama",
    username: "member.dimas",
    phone: "081234567892",
    email: "dimas.pratama@mhs.its.ac.id",
    passwordHash: member1PasswordHash,
    role: Role.MEMBER,
    isActive: true,
  };

  const member1User = await prisma.user.upsert({
    where: { phone: member1Data.phone },
    update: {
      name: member1Data.name,
      username: member1Data.username,
      email: member1Data.email,
      passwordHash: member1Data.passwordHash,
      role: member1Data.role,
      isActive: true,
    },
    create: member1Data,
  });

  await prisma.memberProfile.upsert({
    where: { userId: member1User.id },
    update: {
      namaLengkap: "Dimas Pratama",
      namaPanggilan: "Dimas",
      gender: Gender.MALE,
      tanggalLahir: new Date("2002-05-14"),
      tempatLahir: "Surabaya",
      tinggiBadan: 175.0,
      beratBadan: 68.5,
      golonganDarah: "O",
      namaKontakDarurat: "Bambang Pratama",
      hubunganKontakDarurat: "Orang Tua (Ayah)",
      nomorKontakDarurat: "081122334455",
      kondisiMedis: [],
      catatanMedis: "Kondisi prima, program peningkatan massa otot dan kebugaran fungsional.",
    },
    create: {
      userId: member1User.id,
      namaLengkap: "Dimas Pratama",
      namaPanggilan: "Dimas",
      gender: Gender.MALE,
      tanggalLahir: new Date("2002-05-14"),
      tempatLahir: "Surabaya",
      tinggiBadan: 175.0,
      beratBadan: 68.5,
      golonganDarah: "O",
      namaKontakDarurat: "Bambang Pratama",
      hubunganKontakDarurat: "Orang Tua (Ayah)",
      nomorKontakDarurat: "081122334455",
      kondisiMedis: [],
      catatanMedis: "Kondisi prima, program peningkatan massa otot dan kebugaran fungsional.",
    },
  });

  console.log("\n✅ [3/4] Akun Member 1 (Pria) berhasil disiapkan beserta MemberProfile:");
  console.log(`   - Nama Lengkap : Dimas Pratama (Panggilan: Dimas)`);
  console.log(`   - Role         : ${member1User.role}`);
  console.log(`   - Username     : ${member1User.username}`);
  console.log(`   - WhatsApp     : ${member1User.phone}`);
  console.log(`   - Email        : ${member1User.email}`);
  console.log(`   - Password     : ${member1PasswordPlain}`);
  console.log(`   - Data Fisik   : 175 cm / 68.5 kg (Gol. Darah: O)`);

  // =========================================================================
  // 4. SEED AKUN MEMBER 2 (User Wanita - Siti Rahmawati)
  // Karakteristik: Tabel `users` + Relasi 1-to-1 Wajib ke `member_profiles`.
  // =========================================================================
  const member2PasswordPlain = "MemberPassword123!";
  const member2PasswordHash = await bcrypt.hash(member2PasswordPlain, 10);

  const member2Data = {
    name: "Siti Rahmawati",
    username: "member.siti",
    phone: "081234567893",
    email: "siti.rahmawati@mhs.its.ac.id",
    passwordHash: member2PasswordHash,
    role: Role.MEMBER,
    isActive: true,
  };

  const member2User = await prisma.user.upsert({
    where: { phone: member2Data.phone },
    update: {
      name: member2Data.name,
      username: member2Data.username,
      email: member2Data.email,
      passwordHash: member2Data.passwordHash,
      role: member2Data.role,
      isActive: true,
    },
    create: member2Data,
  });

  await prisma.memberProfile.upsert({
    where: { userId: member2User.id },
    update: {
      namaLengkap: "Siti Rahmawati",
      namaPanggilan: "Siti",
      gender: Gender.FEMALE,
      tanggalLahir: new Date("2003-08-22"),
      tempatLahir: "Malang",
      tinggiBadan: 163.0,
      beratBadan: 53.0,
      golonganDarah: "A",
      namaKontakDarurat: "Nurul Hidayah",
      hubunganKontakDarurat: "Orang Tua (Ibu)",
      nomorKontakDarurat: "081199887766",
      kondisiMedis: ["ASMA"],
      catatanMedis: "Membawa inhaler pribadi saat latihan kardio intensitas tinggi.",
    },
    create: {
      userId: member2User.id,
      namaLengkap: "Siti Rahmawati",
      namaPanggilan: "Siti",
      gender: Gender.FEMALE,
      tanggalLahir: new Date("2003-08-22"),
      tempatLahir: "Malang",
      tinggiBadan: 163.0,
      beratBadan: 53.0,
      golonganDarah: "A",
      namaKontakDarurat: "Nurul Hidayah",
      hubunganKontakDarurat: "Orang Tua (Ibu)",
      nomorKontakDarurat: "081199887766",
      kondisiMedis: ["ASMA"],
      catatanMedis: "Membawa inhaler pribadi saat latihan kardio intensitas tinggi.",
    },
  });

  console.log("\n✅ [4/4] Akun Member 2 (Wanita) berhasil disiapkan beserta MemberProfile:");
  console.log(`   - Nama Lengkap : Siti Rahmawati (Panggilan: Siti)`);
  console.log(`   - Role         : ${member2User.role}`);
  console.log(`   - Username     : ${member2User.username}`);
  console.log(`   - WhatsApp     : ${member2User.phone}`);
  console.log(`   - Email        : ${member2User.email}`);
  console.log(`   - Password     : ${member2PasswordPlain}`);
  console.log(`   - Data Fisik   : 163 cm / 53.0 kg (Gol. Darah: A)`);
  console.log(`   - Riwayat Medis: [ASMA]`);

  console.log("\n🌿 Seeding database selesai! Seluruh 4 akun siap digunakan untuk login.");
}

main()
  .catch((e) => {
    console.error("❌ Error saat seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
