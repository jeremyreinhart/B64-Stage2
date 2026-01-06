/*
  Warnings:

  - You are about to drop the column `des` on the `Product` table. All the data in the column will be lost.
  - Added the required column `desc` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "des",
ADD COLUMN     "desc" TEXT NOT NULL;
