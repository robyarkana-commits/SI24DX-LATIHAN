import React from 'react'
import styles from './mahasiswa.module.css'
import Image from 'next/image';

export default function MahasiswaPage() {
  // buat variabel (const)
  const jurusan = "Sistem Informasi";

  // buat variabel (let)
  // CSS adalah singkatan dari Cascading Style Sheets
  let angkatan: string;
  // isi variabel angkatan
  angkatan = "2024";
  angkatan = "2025";
  angkatan = "2026";

  // komponen button (background, border, radius, color)
  // satuan REM 1, REM = 16px 
  // margin outside, padding inside
  // concatenate jurusan dan angkatan
  // const jurusan_angkatan = jurusan + " " + angkatan;
  const jurusan_angkatan = `${jurusan} - ${angkatan}`;


  return (
    <>
      <Image src="/logo.png" alt="Logo Asean" width={320} height={60} />

      <div>
        <div className="judul kotak">Halaman Mahasiswa</div>
        <div className={`${styles.jurusan} ${styles.garis_kiri}`}>Jurusan {jurusan_angkatan}</div>
        <div>{angkatan}</div>
      </div>

      <div className="m-8 bg-sky-500">Universitas Teknokrat Indonesia</div>

      <button className="bg-red-500 border-4 border-sky-700 rounded-full text-blue-600 py-4">Login</button>
    </>
  );
}
