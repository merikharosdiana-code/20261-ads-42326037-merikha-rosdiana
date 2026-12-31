"use client";
import { hitungRataRataNilai, saringMahasiswaLuarKota } from "./akademik";

export default function Page() {
  const kotaKampus = "Bumiayu";

  const daftarMhs = [
    { nama: "Andi", alamat: { kota: "Brebes", kodePos: "52212" }, nilai: [90, 85, 89] },
    { nama: "Budi", alamat: { kota: "Bumiayu", kodePos: "52273" }, nilai: [80, 85, 84] },
    { nama: "Anwar", alamat: { kota: "Tegal", kodePos: "52111" }, nilai: [70, 75, 80] },
    { nama: "Susi", alamat: { kota: "Bumiayu", kodePos: "52273" }, nilai: [78, 80, 76] },
  ];

  for (const mhs of daftarMhs) {
    console.log(`${mhs.nama} - Nilai Rata-Rata: ${Math.round(hitungRataRataNilai(mhs))}`);
  }

  const luarKota = saringMahasiswaLuarKota(daftarMhs, kotaKampus);
  console.log(`Mahasiswa luar kota: ${luarKota.map((m) => m.nama).join(", ")}`);
  // Output: Mahasiswa luar kota: Andi, Anwar

  return <h1>Cek hasil di Console (F12)</h1>;
}