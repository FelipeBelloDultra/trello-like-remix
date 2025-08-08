/*
  Warnings:

  - You are about to drop the column `boardId` on the `board_members` table. All the data in the column will be lost.
  - You are about to drop the column `roleId` on the `board_members` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `board_members` table. All the data in the column will be lost.
  - You are about to drop the column `board_id` on the `columns` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `columns` table. All the data in the column will be lost.
  - You are about to drop the column `board_id` on the `invites` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `invites` table. All the data in the column will be lost.
  - You are about to drop the column `role_id` on the `roles` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `tasks` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `boards` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[user_id,organization_id]` on the table `board_members` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[organization_id,name]` on the table `roles` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `organization_id` to the `board_members` table without a default value. This is not possible if the table is not empty.
  - Added the required column `role_id` to the `board_members` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `board_members` table without a default value. This is not possible if the table is not empty.
  - Added the required column `organization_id` to the `columns` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `columns` table without a default value. This is not possible if the table is not empty.
  - Added the required column `organization_id` to the `invites` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `invites` table without a default value. This is not possible if the table is not empty.
  - Added the required column `organization_id` to the `roles` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `tasks` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "board_members" DROP CONSTRAINT "board_members_boardId_fkey";

-- DropForeignKey
ALTER TABLE "board_members" DROP CONSTRAINT "board_members_roleId_fkey";

-- DropForeignKey
ALTER TABLE "board_members" DROP CONSTRAINT "board_members_userId_fkey";

-- DropForeignKey
ALTER TABLE "columns" DROP CONSTRAINT "columns_board_id_fkey";

-- DropForeignKey
ALTER TABLE "invites" DROP CONSTRAINT "invites_board_id_fkey";

-- DropForeignKey
ALTER TABLE "roles" DROP CONSTRAINT "roles_role_id_fkey";

-- DropIndex
DROP INDEX "board_members_userId_boardId_key";

-- DropIndex
DROP INDEX "roles_role_id_name_key";

-- AlterTable
ALTER TABLE "board_members" DROP COLUMN "boardId",
DROP COLUMN "roleId",
DROP COLUMN "userId",
ADD COLUMN     "organization_id" TEXT NOT NULL,
ADD COLUMN     "role_id" TEXT NOT NULL,
ADD COLUMN     "user_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "columns" DROP COLUMN "board_id",
DROP COLUMN "updatedAt",
ADD COLUMN     "organization_id" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "invites" DROP COLUMN "board_id",
DROP COLUMN "updatedAt",
ADD COLUMN     "organization_id" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "roles" DROP COLUMN "role_id",
ADD COLUMN     "organization_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "tasks" DROP COLUMN "updatedAt",
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "updatedAt",
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "boards";

-- CreateTable
CREATE TABLE "organizations" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "image_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "organizations_slug_key" ON "organizations"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "board_members_user_id_organization_id_key" ON "board_members"("user_id", "organization_id");

-- CreateIndex
CREATE UNIQUE INDEX "roles_organization_id_name_key" ON "roles"("organization_id", "name");

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "board_members" ADD CONSTRAINT "board_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "board_members" ADD CONSTRAINT "board_members_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "board_members" ADD CONSTRAINT "board_members_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "columns" ADD CONSTRAINT "columns_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invites" ADD CONSTRAINT "invites_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
