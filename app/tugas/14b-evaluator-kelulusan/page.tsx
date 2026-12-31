import { buatPenilai, evaluasiBanyak } from "./penilaian";

export default function Page() {
  // Buat 2 fungsi penilai berbeda
  const penilaiReguler = buatPenilai(70, "Lulus");
  const penilaiUnggulan = buatPenilai(80, "Cum Laude");

  const mhs1 = { nama: "Ayu", nilai: [80, 70, 75] }; // rata-rata 75
  const mhs2 = { nama: "Doni", nilai: [90, 85, 65] }; // rata-rata 80
  const mhs3 = { nama: "Siti", nilai: [95, 90, 92] }; // rata-rata 92

  // Jalankan evaluasiBanyak pada minimal 3 objek mahasiswa
  const hasilReguler = evaluasiBanyak(penilaiReguler, mhs1, mhs2, mhs3);
  const hasilUnggulan = evaluasiBanyak(penilaiUnggulan, mhs1, mhs2, mhs3);

  console.log("------- Evaluasi Lulus -------");
  console.log(hasilReguler);
  console.log("------- Evaluasi CumLaude -------");
  console.log(hasilUnggulan);

  return <h1>Cek output pada konsol</h1>;
}