/*
  Warnings:

  - The primary key for the `Account` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `account_id` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `account_type` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `Account` table. All the data in the column will be lost.
  - The primary key for the `ExpenseApproval` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `approval_date` on the `ExpenseApproval` table. All the data in the column will be lost.
  - You are about to drop the column `approval_id` on the `ExpenseApproval` table. All the data in the column will be lost.
  - You are about to drop the column `approved_by` on the `ExpenseApproval` table. All the data in the column will be lost.
  - You are about to drop the column `rejection_reason` on the `ExpenseApproval` table. All the data in the column will be lost.
  - You are about to drop the column `transaction_id` on the `ExpenseApproval` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `ExpenseApproval` table. All the data in the column will be lost.
  - The primary key for the `Family` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `created_at` on the `Family` table. All the data in the column will be lost.
  - You are about to drop the column `created_by` on the `Family` table. All the data in the column will be lost.
  - You are about to drop the column `family_id` on the `Family` table. All the data in the column will be lost.
  - You are about to drop the column `family_name` on the `Family` table. All the data in the column will be lost.
  - The primary key for the `FamilyMember` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `family_id` on the `FamilyMember` table. All the data in the column will be lost.
  - You are about to drop the column `member_id` on the `FamilyMember` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `FamilyMember` table. All the data in the column will be lost.
  - The primary key for the `Transaction` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `transaction_id` on the `Transaction` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `Transaction` table. All the data in the column will be lost.
  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `created_at` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `full_name` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `password_hash` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `User` table. All the data in the column will be lost.
  - Added the required column `accountType` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `ExpenseApproval` table without a default value. This is not possible if the table is not empty.
  - Added the required column `transactionId` to the `ExpenseApproval` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `ExpenseApproval` table without a default value. This is not possible if the table is not empty.
  - Added the required column `createdBy` to the `Family` table without a default value. This is not possible if the table is not empty.
  - Added the required column `familyName` to the `Family` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `Family` table without a default value. This is not possible if the table is not empty.
  - Added the required column `familyId` to the `FamilyMember` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `FamilyMember` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `FamilyMember` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `Transaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Transaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Account` DROP FOREIGN KEY `Account_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `ExpenseApproval` DROP FOREIGN KEY `ExpenseApproval_approved_by_fkey`;

-- DropForeignKey
ALTER TABLE `ExpenseApproval` DROP FOREIGN KEY `ExpenseApproval_transaction_id_fkey`;

-- DropForeignKey
ALTER TABLE `ExpenseApproval` DROP FOREIGN KEY `ExpenseApproval_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `Family` DROP FOREIGN KEY `Family_created_by_fkey`;

-- DropForeignKey
ALTER TABLE `FamilyMember` DROP FOREIGN KEY `FamilyMember_family_id_fkey`;

-- DropForeignKey
ALTER TABLE `FamilyMember` DROP FOREIGN KEY `FamilyMember_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `Transaction` DROP FOREIGN KEY `Transaction_user_id_fkey`;

-- DropIndex
DROP INDEX `Account_user_id_fkey` ON `Account`;

-- DropIndex
DROP INDEX `ExpenseApproval_approved_by_fkey` ON `ExpenseApproval`;

-- DropIndex
DROP INDEX `ExpenseApproval_transaction_id_fkey` ON `ExpenseApproval`;

-- DropIndex
DROP INDEX `ExpenseApproval_user_id_fkey` ON `ExpenseApproval`;

-- DropIndex
DROP INDEX `Family_created_by_fkey` ON `Family`;

-- DropIndex
DROP INDEX `FamilyMember_family_id_fkey` ON `FamilyMember`;

-- DropIndex
DROP INDEX `FamilyMember_user_id_fkey` ON `FamilyMember`;

-- DropIndex
DROP INDEX `Transaction_user_id_fkey` ON `Transaction`;

-- AlterTable
ALTER TABLE `Account` DROP PRIMARY KEY,
    DROP COLUMN `account_id`,
    DROP COLUMN `account_type`,
    DROP COLUMN `user_id`,
    ADD COLUMN `accountType` ENUM('bank', 'credit_card', 'investment') NOT NULL,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `userId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `ExpenseApproval` DROP PRIMARY KEY,
    DROP COLUMN `approval_date`,
    DROP COLUMN `approval_id`,
    DROP COLUMN `approved_by`,
    DROP COLUMN `rejection_reason`,
    DROP COLUMN `transaction_id`,
    DROP COLUMN `user_id`,
    ADD COLUMN `approvalDate` DATETIME(3) NULL,
    ADD COLUMN `approvedBy` INTEGER NULL,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `rejectionReason` VARCHAR(191) NULL,
    ADD COLUMN `transactionId` INTEGER NOT NULL,
    ADD COLUMN `userId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `Family` DROP PRIMARY KEY,
    DROP COLUMN `created_at`,
    DROP COLUMN `created_by`,
    DROP COLUMN `family_id`,
    DROP COLUMN `family_name`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `createdBy` INTEGER NOT NULL,
    ADD COLUMN `familyName` VARCHAR(191) NOT NULL,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `FamilyMember` DROP PRIMARY KEY,
    DROP COLUMN `family_id`,
    DROP COLUMN `member_id`,
    DROP COLUMN `user_id`,
    ADD COLUMN `familyId` INTEGER NOT NULL,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `userId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `Transaction` DROP PRIMARY KEY,
    DROP COLUMN `transaction_id`,
    DROP COLUMN `user_id`,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `userId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `User` DROP PRIMARY KEY,
    DROP COLUMN `created_at`,
    DROP COLUMN `full_name`,
    DROP COLUMN `password_hash`,
    DROP COLUMN `user_id`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `name` VARCHAR(191) NULL,
    ADD COLUMN `password` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `Account` ADD CONSTRAINT `Account_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Transaction` ADD CONSTRAINT `Transaction_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Family` ADD CONSTRAINT `Family_createdBy_fkey` FOREIGN KEY (`createdBy`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FamilyMember` ADD CONSTRAINT `FamilyMember_familyId_fkey` FOREIGN KEY (`familyId`) REFERENCES `Family`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FamilyMember` ADD CONSTRAINT `FamilyMember_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ExpenseApproval` ADD CONSTRAINT `ExpenseApproval_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ExpenseApproval` ADD CONSTRAINT `ExpenseApproval_transactionId_fkey` FOREIGN KEY (`transactionId`) REFERENCES `Transaction`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ExpenseApproval` ADD CONSTRAINT `ExpenseApproval_approvedBy_fkey` FOREIGN KEY (`approvedBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
