"use client";
import { useEffect } from "react";
import { gabungBelanja as satukanDaftar } from "./belanja";

export default function Page() {
  const daftarA = ["Beras", "Minyak Goreng"];
  const daftarB = ["Gula", "Telur"];
  const hasil = satukanDaftar(daftarA, daftarB);

  useEffect(() => {
    for (const [index, item] of hasil.entries()) {
      console.log(`${index + 1}. ${item}`);
    }
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>7c - Penggabung Daftar Belanja</h1>
      <ol>{hasil.map((item, i) => <li key={i}>{item}</li>)}</ol>
    </div>
  );
}