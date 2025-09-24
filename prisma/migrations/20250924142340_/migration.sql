/*
  Warnings:

  - You are about to drop the column `providerEmailId` on the `OAuth` table. All the data in the column will be lost.
  - Added the required column `providerUserId` to the `OAuth` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."OAuth" DROP COLUMN "providerEmailId",
ADD COLUMN     "providerUserId" TEXT NOT NULL;
