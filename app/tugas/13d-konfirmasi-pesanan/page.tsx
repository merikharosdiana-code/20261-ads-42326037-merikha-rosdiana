"use client"
import { prosesPesanan } from "./pesanan";

export default function Page() {
  const pesanan = { id: "ORD-101", menu: "Kopi Gula Aren" };

  prosesPesanan(pesanan, 2000, (pesan) => {
    console.log(`Konfirmasi: ${pesan}`);
  });

  return <h1>Pesanan sedang diproses... cek konsol setelah 2 detik</h1>;
}