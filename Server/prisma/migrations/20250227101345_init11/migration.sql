/*
  Warnings:

  - You are about to drop the column `familyName` on the `Family` table. All the data in the column will be lost.
  - Added the required column `name` to the `Family` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Family` DROP COLUMN `familyName`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL;
