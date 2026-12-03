// CRUD tb_barang
// CREATE = post
// READ = GET
// UPDATE = PUT / PATCH
// DELETE = DELETE
//fungsi lawas (tradisional)
//sync function GET(){}
// BUAT FUNGSI READ DATA ATAU GET
import { prisma } from "@/lib/prisma";

export async function GET() {
  const barang = await prisma.tb_barang.findMany();

  return Response.json(barang);
}