"use client";
import { useEffect } from "react";
import { ambilGenap, ambilGanjil } from "./pemisah";

export default function Page() {
  const angkaAcak = [12, 7, 25, 30, 41, 8, 19, 50];
  const genap = ambilGenap(angkaAcak);
  const ganjil = ambilGanjil(angkaAcak);

  // Sesuai perintah tertulis: genap di depan, ganjil di belakang
  const gabungan = [...genap, ...ganjil];

  useEffect(() => {
    console.log(gabungan);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>8b - Pisah Ganjil Genap</h1>
      <p>Angka awal: {angkaAcak.join(", ")}</p>
      <p>Genap: {genap.join(", ")}</p>
      <p>Ganjil: {ganjil.join(", ")}</p>
      <p>Hasil gabungan: [{gabungan.join(", ")}]</p>
    </div>
  );
}