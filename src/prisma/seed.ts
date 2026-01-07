import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Reset data
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();

  const catTech = await prisma.category.create({
    data: { category: "Technology" },
  });
  const catFood = await prisma.category.create({
    data: { category: "Culinary" },
  });

  const post1 = await prisma.post.create({
    data: {
      title: "Prisma Guide",
      content: "Tutorial Prisma for beginner",
      categoryId: catTech.id,
    },
  });
  const post2 = await prisma.post.create({
    data: {
      title: "React Tips",
      content: "Tutorial ReactJs",
      categoryId: catTech.id,
    },
  });
  const post3 = await prisma.post.create({
    data: {
      title: "Food Vloger",
      content: "Food Review",
      categoryId: catFood.id,
    },
  });

  const commentData = [];

  for (let i = 1; i <= 12; i++) {
    commentData.push({ message: `Very Petrified`, postId: post1.id });
  }

  for (let i = 1; i <= 15; i++) {
    commentData.push({
      message: `Continue the tutorial sir`,
      postId: post2.id,
    });
  }

  for (let i = 1; i <= 5; i++) {
    commentData.push({ message: `Makes My Appetite`, postId: post3.id });
  }

  await prisma.comment.createMany({
    data: commentData,
  });
}

main()
  .then(() => {
    console.log("seeding completed");
  })
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
