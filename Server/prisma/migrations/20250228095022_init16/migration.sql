-- AlterTable
ALTER TABLE `Transaction` ADD COLUMN `status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending';
