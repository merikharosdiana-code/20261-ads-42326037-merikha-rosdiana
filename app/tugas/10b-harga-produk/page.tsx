"use client";
import ubahHarga from "./produk";

export default function Page() {
  const produkLama = { nama: "PP 1 kg / 100 lbr", harga: 5500, stok: 100 };
  const produkBaru = ubahHarga(produkLama, 7000);

  console.log("Produk Asli:", produkLama);
  // { nama: 'PP 1 kg / 100 lbr', harga: 5500, stok: 100 }
  console.log("Produk Baru:", produkBaru);
  // { nama: 'PP 1 kg / 100 lbr', harga: 7000, stok: 100 }

  return <h1>Cek hasil di Console (F12)</h1>;
}