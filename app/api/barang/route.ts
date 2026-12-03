
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// READ = GET
export async function GET() {
  try {
    const barang = await prisma.tb_barang.findMany();

    return NextResponse.json({
      success: true,
      message: "Data barang berhasil diambil",
      data: barang,
      meta: {
        code: 200,
        total: barang.length,
      },
    });
  } catch (error) {
    console.error("GET ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data barang",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// CREATE = POST
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (
      !body.kode ||
      !body.nama ||
      body.harga === undefined ||
      body.stok === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Kode, nama, harga, dan stok wajib diisi",
        },
        { status: 400 }
      );
    }

    //cek kode barang ada atau tidak
    const check = await prisma.tb_barang.findUnique({
        where:{
        kode: body.kode,
        },
    });
    //jika kode barang sudah ada
    if (check)
    {
    return NextResponse.json(
      {
        success: false,
        message: "Data barang gagal di simpan disimpan",
        meta: {
          code: 409,
        },
      },
      { status: 409 }
    );    
    }

    //jika kode barang blm ada

    const save = await prisma.tb_barang.create({
      data: {
        kode: String(body.kode),
        nama: String(body.nama),
        harga: Number(body.harga),
        stok: Number(body.stok),
        Keterangan: body.keterangan
          ? String(body.keterangan)
          : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Data barang berhasil disimpan",
        data: save,
        meta: {
          code: 201,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal menyimpan data barang",
        error: String(error),
      },
      { status: 500 }
    );
  }
}
