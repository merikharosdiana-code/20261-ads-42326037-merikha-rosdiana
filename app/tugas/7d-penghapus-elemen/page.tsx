"use client";
import { useEffect } from "react";
import { hapusDariAntrean } from "./antrean";

export default function Page() {
  // Pengujian 1: indeks valid
  const antrean1 = ["Andi", "Budi", "Citra", "Dewi"];
  const hasilValid = hapusDariAntrean([...antrean1], 1);

  // Pengujian 2: indeks di luar batas
  const antrean2 = ["Andi", "Budi", "Citra"];
  const hasilTidakValid = hapusDariAntrean([...antrean2], 10);

  useEffect(() => {
    console.log("--- Pengujian 1: Hapus indeks 1 (valid) ---");
    for (const [i, nama] of hasilValid.entries()) {
      console.log(`${i + 1}. ${nama}`);
    }
    console.log("--- Pengujian 2: Hapus indeks 10 (tidak valid) ---");
    // Pesan "Indeks tidak ditemukan." sudah muncul dari fungsi
    for (const [i, nama] of hasilTidakValid.entries()) {
      console.log(`${i + 1}. ${nama}`);
    }
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>7d - Penghapus Elemen Antrean</h1>
      <h3>Pengujian 1 - Hapus indeks 1:</h3>
      <ol>{hasilValid.map((n, i) => <li key={i}>{n}</li>)}</ol>
      <h3>Pengujian 2 - Hapus indeks 10:</h3>
      <p>Indeks tidak ditemukan.</p>
      <ol>{hasilTidakValid.map((n, i) => <li key={i}>{n}</li>)}</ol>
    </div>
  );
}