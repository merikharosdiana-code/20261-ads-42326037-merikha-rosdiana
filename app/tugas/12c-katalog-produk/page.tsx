"use client";
import { gabungKatalog as satukanKatalog, buatSorotan } from "./katalog";

export default function Page() {
  const katalogA = [
    { kode: "P01", nama: "Laptop", stok: 5 },
    { kode: "P02", nama: "Mouse", stok: 10 },
    { kode: "P03", nama: "Keyboard", stok: 7 },
  ];

  const katalogB = [
    { kode: "P02", nama: "Mouse", stok: 5 }, // duplikat, stok jadi 15
    { kode: "P04", nama: "Monitor", stok: 3 },
    { kode: "P05", nama: "Printer", stok: 2 },
  ];

  const hasil = satukanKatalog(katalogA, katalogB);

  console.log("Katalog Awal A (tidak berubah):", katalogA);
  console.log("Katalog Hasil Akumulasi:", hasil);
  // Mouse stoknya 15, total 5 produk unik
  console.log(buatSorotan(hasil));
  // Output: Produk unggulan: Laptop, Mouse, dan 3 produk lainnya

  return <h1>Cek hasil di Console (F12)</h1>;
}