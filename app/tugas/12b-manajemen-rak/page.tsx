"use client";
import { simpanBarang, cariBarang, hitungSlotKosong, getDenahRak } from "./rakGudang";

export default function Page() {
  console.log("Simpan Kresek [0][0]:", simpanBarang(0, 0, "Kresek")); // true
  console.log("Simpan Cup [0][2]:", simpanBarang(0, 2, "Cup")); // true
  console.log("Simpan lagi di [0][0] yang sudah terisi:", simpanBarang(0, 0, "Sendok")); // false
  console.log("Simpan di luar batas [5][5]:", simpanBarang(5, 5, "Gunting")); // false

  console.log(cariBarang("Cup")); // Ditemukan di [0][2] - Kode A3
  console.log(cariBarang("Gunting")); // Barang tidak ditemukan

  console.log("Slot kosong tersisa:", hitungSlotKosong()); // 4
  console.log("Denah Rak:", getDenahRak());

  return <h1>Cek hasil di Console (F12)</h1>;
}