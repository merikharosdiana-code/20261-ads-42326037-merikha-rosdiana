"use client";
import { useEffect } from "react";
import { hitungRataRata, cariNilaiTertinggi, hitungJumlahLulus as hitungLulus } from "./statistik";

export default function Page() {
  const nilaiUjian = [75, 85, 60, 90, 70, 80];
  const batasLulus = 70;

  const rataRata = hitungRataRata(nilaiUjian);
  const tertinggi = cariNilaiTertinggi(nilaiUjian);
  const jumlahLulus = hitungLulus(nilaiUjian, batasLulus);

  useEffect(() => {
    console.log(`Rata-rata nilai: ${rataRata}`);
    console.log(`Nilai tertinggi: ${tertinggi}`);
    console.log(`Jumlah mahasiswa lulus: ${jumlahLulus} dari ${nilaiUjian.length} mahasiswa.`);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>8a - Statistik Nilai</h1>
      <p>Nilai: {nilaiUjian.join(", ")}</p>
      <p>Rata-rata nilai: {rataRata}</p>
      <p>Nilai tertinggi: {tertinggi}</p>
      <p>Jumlah mahasiswa lulus: {jumlahLulus} dari {nilaiUjian.length} mahasiswa.</p>
    </div>
  );
}