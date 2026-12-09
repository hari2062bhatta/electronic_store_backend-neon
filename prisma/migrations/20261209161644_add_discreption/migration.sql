/*
  Warnings:

  - Added the required column `discreption` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "discreption" TEXT NOT NULL,
ALTER COLUMN "image" DROP NOT NULL;
