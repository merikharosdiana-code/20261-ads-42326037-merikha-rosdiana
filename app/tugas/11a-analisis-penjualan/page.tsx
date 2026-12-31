"use client";
import { hitungTotalOmzet, cariTransaksiTerbesar, hitungTransaksiGrosir as hitungGrosir } from "./penjualan";

export default function Page() {
  const transaksi = [
    { produk: "KRESEK 15 DOP", harga: 4500, kuantitas: 10 },
    { produk: "CUP 16OZ NATURAL", harga: 12000, kuantitas: 5 },
    { produk: "MARGARIN 250 GR", harga: 6000, kuantitas: 2 },
    { produk: "SENDOK BEBEK", harga: 3500, kuantitas: 1 },
  ];

  // Cetak per transaksi kayak contoh di PPT
  for (const item of transaksi) {
    console.log(`${item.produk} ${item.kuantitas}X@${item.harga} ${item.harga * item.kuantitas}`);
  }

  const total = hitungTotalOmzet(transaksi);
  const terbesar = cariTransaksiTerbesar(transaksi);
  const jumlahGrosir = hitungGrosir(transaksi);
  const namaGrosir = transaksi.filter((t) => t.kuantitas >= 5).map((t) => t.produk).join(", ");

  console.log(`TOTAL: ${total}`);
  console.log(`TRANSAKSI TERBESAR: ${terbesar.produk}`);
  console.log(`JUMLAH TRANSAKSI GROSIR: ${jumlahGrosir}`);
  console.log(`TRANSAKSI GROSIR: ${namaGrosir}`);

  return <h1>Cek hasil di Console (F12)</h1>;
}