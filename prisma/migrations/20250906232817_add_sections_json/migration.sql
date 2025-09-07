/*
  Warnings:

  - You are about to drop the column `description` on the `PageContent` table. All the data in the column will be lost.
  - You are about to drop the column `key` on the `PageContent` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `PageContent` table. All the data in the column will be lost.
  - Added the required column `sections` to the `PageContent` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."PageContent_key_key";

-- AlterTable
ALTER TABLE "public"."PageContent" DROP COLUMN "description",
DROP COLUMN "key",
DROP COLUMN "title",
ADD COLUMN     "sections" JSONB NOT NULL;
