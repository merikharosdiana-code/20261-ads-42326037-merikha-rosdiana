"use client";
import { tambahItem, buatStruk as cetakStruk } from "./keranjang";

export default function Page() {
  const pesananAwal = {
    idPesanan: "ORD-001",
    pelanggan: { nama: "Budi", isMember: true },
    items: [{ nama: "Kresek", harga: 5000, qty: 2 }],
  };

  // Tambah 2 item baru secara imutabel
  const pesanan1 = tambahItem(pesananAwal, { nama: "Cup", harga: 12000, qty: 10 });
  const pesananAkhir = tambahItem(pesanan1, { nama: "Sendok", harga: 3500, qty: 5 });

  console.log("Pesanan Awal (tidak berubah):", pesananAwal);
  console.log("Pesanan Akhir:", pesananAkhir);
  console.log("Struk:", cetakStruk(pesananAkhir));
  // Struk: { idPesanan: 'ORD-001', namaPelanggan: 'Budi',
  // totalAwal: 147500, diskon: 7375, totalBayar: 140125 }

  return <h1>Cek hasil di Console (F12)</h1>;
}