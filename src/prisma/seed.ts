import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Menghapus semua data lama...");

  await prisma.stock.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.supplier.deleteMany({});
  await prisma.user.deleteMany({});

  console.log("✅ Semua data lama berhasil dihapus");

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

  await prisma.supplier.createMany({
    data: [
      { name: "Supplier 1" },
      { name: "Supplier 2" },
      { name: "Supplier 3" },
    ],
  });

  await prisma.product.createMany({
    data: [
      { name: "Product 1", price: 100 },
      { name: "Product 2", price: 200 },
      { name: "Product 3", price: 300 },
      { name: "Product 4", price: 400 },
    ],
  });

  await prisma.stock.createMany({
    data: [
      { supplierId: 1, productId: 1, quantity: 5 },
      { supplierId: 1, productId: 2, quantity: 10 },
      { supplierId: 2, productId: 2, quantity: 8 },
      { supplierId: 2, productId: 3, quantity: 12 },
      { supplierId: 3, productId: 1, quantity: 7 },
      { supplierId: 3, productId: 4, quantity: 15 },
    ],
  });

  console.log("🎉 Semua seed data berhasil dibuat!");
}

main()
  .catch((e) => {
    console.error("❌ Seed gagal:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
