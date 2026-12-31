"use client";
import { formatProfil } from "./mahasiswa";

export default function Page() {
  const mahasiswa1 = { nim: "123456789", nama: "Budi", ipk: 3.8 };
  const mahasiswa2 = { nim: "202601", nama: "Andi", ipk: 3.2 };

  console.log(formatProfil(mahasiswa1));
  // Output: 123456789 - Budi (Cumlaude)
  console.log(formatProfil(mahasiswa2));
  // Output: 202601 - Andi (Reguler)

  return <h1>Cek hasil di Console (F12)</h1>;
}