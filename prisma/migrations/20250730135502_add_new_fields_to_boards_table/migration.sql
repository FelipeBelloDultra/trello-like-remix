/*
  Warnings:

  - You are about to drop the column `title` on the `boards` table. All the data in the column will be lost.
  - Added the required column `name` to the `boards` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `boards` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "boards" DROP COLUMN "title",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "slug" TEXT NOT NULL;
