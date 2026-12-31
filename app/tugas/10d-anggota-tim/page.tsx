"use client";
import { tambahAnggota } from "./tim";

export default function Page() {
  const daftarTim = [
    { nama: "Yusuf", peran: "Ketua" },
    { nama: "Budi", peran: "Sekretaris" },
  ];

  const total = tambahAnggota(daftarTim, { nama: "Aris", peran: "Bendahara" });

  console.log(`Daftar ${total} anggota tim:`);
  let nomor = 1;
  for (const anggota of daftarTim) {
    console.log(`${nomor}. ${anggota.nama} - ${anggota.peran}`);
    nomor++;
  }
  // Output:
  // Daftar 3 anggota tim:
  // 1. Yusuf - Ketua
  // 2. Budi - Sekretaris
  // 3. Aris - Bendahara

  return <h1>Cek hasil di Console (F12)</h1>;
}