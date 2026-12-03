
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Data Barang",
  description: "Sistem Informasi Data Barang",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
    data-theme="cupcake"
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">

        <header className="site-header">
          <Image
            src="/image.png"
            alt="Logo Universitas Teknokrat Indonesia"
            width={90}
            height={90}
            className="logo"
            priority
          />
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="site-footer">
          © 2026 - Nama (SI 2028)
        </footer>

      </body>
    </html>
  );
}
