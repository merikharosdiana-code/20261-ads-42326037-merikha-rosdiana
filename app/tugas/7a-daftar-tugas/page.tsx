"use client";
import { useEffect } from "react";
import { tambahTugas } from "./tugas";

export default function Page() {
  const daftar = ["Belajar Algoritma", "Kerjakan Tugas"];
  const total1 = tambahTugas(daftar, "Baca Buku");
  const total2 = tambahTugas(daftar, "Olahraga");

  useEffect(() => {
    console.log(`Terdapat ${total2} buah tugas terbaru, yaitu: ${daftar[0]}, ${daftar[1]}, dan ${daftar[2]}.`);
    console.log(`${daftar[0]}, ${daftar[1]}, ${daftar[2]}, ${daftar[3]}`);
    console.log(`Total setelah tambah pertama: ${total1}`);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>7a - Daftar Tugas</h1>
      <p>Terdapat {total2} buah tugas terbaru, yaitu: {daftar.join(", ")}.</p>
      <ul>{daftar.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
}