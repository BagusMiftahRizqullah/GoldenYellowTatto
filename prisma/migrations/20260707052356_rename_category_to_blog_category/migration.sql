/*
  Warnings:

  - The primary key for the `BlogCategory` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `blogId` on the `BlogCategory` table. All the data in the column will be lost.
  - You are about to drop the column `categoryId` on the `BlogCategory` table. All the data in the column will be lost.
  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[name]` on the table `BlogCategory` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[slug]` on the table `BlogCategory` will be added. If there are existing duplicate values, this will fail.
  - The required column `id` was added to the `BlogCategory` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `name` to the `BlogCategory` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `BlogCategory` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `BlogCategory` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "BlogCategory" DROP CONSTRAINT "BlogCategory_blogId_fkey";

-- DropForeignKey
ALTER TABLE "BlogCategory" DROP CONSTRAINT "BlogCategory_categoryId_fkey";

-- AlterTable
ALTER TABLE "BlogCategory" DROP CONSTRAINT "BlogCategory_pkey",
DROP COLUMN "blogId",
DROP COLUMN "categoryId",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "id" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "slug" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD CONSTRAINT "BlogCategory_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "Category";

-- CreateTable
CREATE TABLE "BlogOnCategory" (
    "blogId" TEXT NOT NULL,
    "blogCategoryId" TEXT NOT NULL,

    CONSTRAINT "BlogOnCategory_pkey" PRIMARY KEY ("blogId","blogCategoryId")
);

-- CreateIndex
CREATE UNIQUE INDEX "BlogCategory_name_key" ON "BlogCategory"("name");

-- CreateIndex
CREATE UNIQUE INDEX "BlogCategory_slug_key" ON "BlogCategory"("slug");

-- AddForeignKey
ALTER TABLE "BlogOnCategory" ADD CONSTRAINT "BlogOnCategory_blogId_fkey" FOREIGN KEY ("blogId") REFERENCES "Blog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BlogOnCategory" ADD CONSTRAINT "BlogOnCategory_blogCategoryId_fkey" FOREIGN KEY ("blogCategoryId") REFERENCES "BlogCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
