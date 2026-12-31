"use client"; // WAJIB, biar setInterval jalan di browser & log muncul di console browser

import mulaiPanggilAntrean from "./antrean-klinik";

export default function Page() {
  const daftarPasien = [
    { nomor: 1, nama: "Andri", poli: "Poli Umum" },
    { nomor: 2, nama: "Siti", poli: "Poli Gigi" },
    { nomor: 3, nama: "Budi", poli: "Poli Anak" },
  ];

  // Jalankan simulasi pemanggilan setiap 1000 ms
  mulaiPanggilAntrean(
    daftarPasien,
    1000,
    (pasien, sisa) => {
      console.log(
        `Memanggil pasien no. ${pasien.nomor} - ${pasien.nama} menuju ${pasien.poli}.`
      );
      console.log(`Sisa antrean: ${sisa}`);
    },
    () => {
      console.log(`--------`);
      console.log(`Seluruh pasien dalam antrian telah dipanggil.`);
      console.log(`Jumlah pasien: ${daftarPasien.length}.`);
    }
  );

  return <h1>Antrean klinik sedang dipanggil... cek konsol tiap 1 detik</h1>;
}