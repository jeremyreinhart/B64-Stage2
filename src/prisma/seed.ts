import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();

  // Insert sample users
  await prisma.user.createMany({
    data: [
      { name: "Alice", email: "alice@example.com", points: 1020 },
      { name: "Bob", email: "bob@example.com", points: 280 },
      { name: "Charlie", email: "charlie@example.com", points: 455 },
      { name: "Doni", email: "doni@example.com", points: 100 },
      { name: "Ferry", email: "ferry@example.com", points: 320 },
      { name: "Andre", email: "andre@example.com", points: 250 },
    ],
  });

  console.log("✅ Seed Users selesai.");
}

main()
  .catch((e) => {
    console.error("❌ Seed gagal:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
