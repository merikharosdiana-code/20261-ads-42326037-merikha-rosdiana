// Slide 14: Gabungan Default Import + Named Import
import modulus, { tambah, kurang, bagi, kali } from "./math";

// Slide 16: Alias Import
import { cetak as cetakGrafik } from "./graph";
import { cetak as cetakLaporan } from "./report";

// Slide 17: Namespace Import
import * as Math from "./math";

export default function Page() {
  const a: number = 10;
  const b: number = 20;
  const hasil = tambah(a, b);

  // Slide 12: Named Import
  console.log(`Penjumlahan ${a} dan ${b} = ${hasil}`);
  console.log(`Pengurangan ${a} dan ${b} = ${kurang(a, b)}`);
  console.log(`Pembagian ${a} dan ${b} = ${bagi(a, b)}`);
  console.log(`Perkalian ${a} dan ${b} = ${kali(a, b)}`);

  // Slide 13: Default Import
  console.log(`Modulus ${a} dan ${b} = ${modulus(a, b)}`);

  // Slide 16: Alias Import
  console.log(cetakGrafik());
  console.log(cetakLaporan());

  // Slide 17: Namespace Import
  console.log(`Penjumlahan ${a} dan ${b} = ${Math.tambah(a, b)}`);
  console.log(`Pengurangan ${a} dan ${b} = ${Math.kurang(a, b)}`);
  console.log(`Modulus ${a} dan ${b} = ${Math.default(a, b)}`);

  return (
    <main>
      <h1>S6 - Prinsip SOLID, Modularitas dan Struktur Berkas Proyek</h1>
      <p>Penjumlahan {a} dan {b} = {hasil}</p>
      <p>Pengurangan {a} dan {b} = {kurang(a, b)}</p>
      <p>Pembagian {a} dan {b} = {bagi(a, b)}</p>
      <p>Perkalian {a} dan {b} = {kali(a, b)}</p>
      <p>Modulus {a} dan {b} = {modulus(a, b)}</p>
      <p>{cetakGrafik()}</p>
      <p>{cetakLaporan()}</p>
      <p>Lihat semua hasil di Console browser, tekan F12</p>
    </main>
  );
}