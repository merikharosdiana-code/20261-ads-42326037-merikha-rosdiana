"use client";
import { useEffect } from "react";
import { namaBarang, stokBarang, tambahBarang, ubahStok, bersihkanStokHabis, tampilkanStokGudang } from "./gudang";

export default function Page() {
  useEffect(() => {
    // Reset biar tidak dobel kalau refresh / StrictMode
    namaBarang.length = 0;
    stokBarang.length = 0;

    // Simulasi: penambahan barang
    tambahBarang("Beras", 10);
    tambahBarang("Gula", 5);
    tambahBarang("Minyak", 3);

    // Simulasi: pengurangan stok hingga habis
    ubahStok("Gula", -5); // Gula jadi 0
    ubahStok("Minyak", -1); // Minyak jadi 2

    // Bersihkan yang habis, lalu tampilkan
    bersihkanStokHabis();
    tampilkanStokGudang();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>8c - Stok Gudang</h1>
      <p>Cek Console (F12) untuk output lengkapnya.</p>
      <ol>
        {namaBarang.map((nama, i) => (
          <li key={i}>{nama}, jumlah stok {stokBarang[i]}</li>
        ))}
      </ol>
    </div>
  );
}