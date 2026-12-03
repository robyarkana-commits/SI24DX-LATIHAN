
import Image from "next/image";

export default function Home() {
  console.log("Halaman Data Barang berhasil dibuka!");

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* HEADER */}
      <header className="w-full h-[100px] bg-[#A8322D] flex items-center px-4">
        <Image
          src="/image.png"
          alt="Logo Universitas Teknokrat Indonesia"
          width={90}
          height={90}
          className="object-contain w-auto h-auto"
          priority
        />
      </header>

      {/* KONTEN */}
      <main className="flex-1 p-7">
        <h1 className="text-base text-gray-800">
          Halaman Tampil Data Barang
        </h1>
      </main>

      {/* FOOTER */}
      <footer className="w-full h-[52px] bg-[#FFA500] flex items-center justify-center">
        <p className="text-gray-900 text-sm">
          © 2026 - Nama (SI 2028)
        </p>
      </footer>

    </div>
  );
}
