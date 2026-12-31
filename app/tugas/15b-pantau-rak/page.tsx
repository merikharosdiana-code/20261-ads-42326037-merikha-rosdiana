"use client"; // Wajib, biar setInterval jalan di browser

import { cariStokMinimal, pantauGudangBerkala, type Sel } from "./gudang-service";

export default function Page() {
  // Buat rak 2D ukuran 5x10 berisi objek barang (5 baris x 10 kolom)
  const rak: Sel[][] = [];
  for (let b = 0; b < 5; b++) {
    const baris: Sel[] = [];
    for (let k = 0; k < 10; k++) {
      baris.push({
        kode: `B${b + 1}-${k + 1}`,
        barang: b === 0 && k === 0 ? "Mouse" : `Barang ${b + 1}-${k + 1}`,
        // Buat beberapa stok menipis di awal biar keliatan
        stok: b === 0 && k <= 2 ? k : 10 + k,
      });
    }
    rak.push(baris);
  }
  // Override biar sama kayak contoh PPT
  rak[0][0] = { kode: "B1-1", barang: "Mouse", stok: 3 };
  rak[0][1] = { kode: "B1-2", barang: "Keyboard", stok: 1 };
  rak[1][0] = { kode: "B2-1", barang: "Switch", stok: 1 };

  console.log("--- Laporan Pengecekan ke-1 ---");
  console.log(cariStokMinimal(rak, 3));

  // Jalankan pemantauan berkala sebanyak 3 kali dengan interval 1000 ms
  pantauGudangBerkala(rak, 3, 1000, (daftarMenipis, cekKe) => {
    console.log(`--- Laporan Pengecekan ke-${cekKe} ---`);
    daftarMenipis.forEach(({ sel, baris, kolom }) => {
      console.log(`[${baris}][${kolom}] ${sel.kode} ${sel.barang} (Sisa stok: ${sel.stok})`);
    });
  });

  return <h1>Pemantauan gudang jalan... cek konsol tiap 1 detik</h1>;
}