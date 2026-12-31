"use client"; // Wajib, biar setTimeout / debounce jalan di browser

// Import fungsi dari debounce.ts (gunakan alias import) dan taskRunner.ts
import { buatDebounce as buatPencarianDebounce } from "./debounce";
import jalankanTugasBerurutan from "./task-runner";

export default function Page() {
  // (1) Simulasi Debounce: 3 ketikan cepat, hanya yang terakhir yang dieksekusi
  const cariDebounce = buatPencarianDebounce((kataKunci) => {
    console.log(`[PENCARIAN DIEKSEKUSI] Kata kunci: ${kataKunci}`);
  }, 500);

  // Simulasi user ngetik cepat: "ty" -> "typ" -> "typescript"
  cariDebounce("ty");
  cariDebounce("typ");
  cariDebounce("typescript"); // Hanya ini yang dieksekusi setelah 500ms

  // (2) Eksekusi 3 objek tugas dengan durasi berbeda secara berurutan
  jalankanTugasBerurutan(
    (totalMs) => {
      console.log(`Semua tugas selesai dalam total waktu: ${totalMs}ms`);
    },
    { id: 1, nama: "Validasi Data", durasiMs: 1000 },
    { id: 2, nama: "Kompresi Berkas", durasiMs: 1500 },
    { id: 3, nama: "Kirim Laporan", durasiMs: 800 }
  );

  return <h1>Cek konsol: debounce + tugas berurutan</h1>;
}