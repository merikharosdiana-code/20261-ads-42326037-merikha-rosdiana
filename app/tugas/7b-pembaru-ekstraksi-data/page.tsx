"use client";
import { useEffect } from "react";
import perbaruiDanAmbil from "./nilai";

export default function Page() {
  const daftarNilai = [70, 85, 90];
  const hasil = perbaruiDanAmbil(daftarNilai, 90);

  useEffect(() => {
    console.log(hasil);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>7b - Pembaru Nilai</h1>
      <p>Array awal: [70, 85, 90]</p>
      <p>Setelah diubah indeks ke-0 jadi 90:</p>
      <p><b>{hasil}</b></p>
    </div>
  );
}