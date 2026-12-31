"use client";
import { gudang, tambahProduk, ubahStok, hapusProdukHabis } from "./inventaris";

export default function Page() {
  // 1. Tambah 3 produk
  tambahProduk("P01", "Kresek", 10);
  tambahProduk("P02", "Cup", 5);
  tambahProduk("P03", "Sendok", 2);
  console.log("Gudang awal:", gudang);

  // 2. Pengurangan stok sampai 0
  ubahStok("P02", -5); // Cup jadi 0

  // 3. Pengurangan yang ditolak karena negatif
  ubahStok("P03", -5); // Sendok stok 2 - 5 = -3 -> ditolak

  console.log("Sebelum dibersihkan:", gudang);

  // 4. Bersihkan produk habis
  hapusProdukHabis();
  console.log("Setelah dibersihkan:", gudang);
  // Cup hilang, tinggal Kresek & Sendok

  return <h1>Cek hasil di Console (F12)</h1>;
}