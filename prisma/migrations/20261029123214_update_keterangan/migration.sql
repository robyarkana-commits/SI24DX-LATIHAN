/*
  Warnings:

  - You are about to drop the column `Keterangan` on the `tb_barang` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tb_barang" DROP COLUMN "Keterangan",
ADD COLUMN     "keterangan" VARCHAR(100);
