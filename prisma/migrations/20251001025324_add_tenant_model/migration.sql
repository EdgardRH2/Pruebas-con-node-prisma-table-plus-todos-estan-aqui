/*
  Warnings:

  - Added the required column `tenatId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "tenatId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "public"."Tenat" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tenat_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_tenatId_fkey" FOREIGN KEY ("tenatId") REFERENCES "public"."Tenat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
