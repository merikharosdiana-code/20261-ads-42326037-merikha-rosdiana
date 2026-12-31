export type Tugas = { id: number; nama: string; durasiMs: number };

// export default
export default function jalankanTugasBerurutan(
  saatSelesaiSemua: (totalMs: number) => void,
  ...daftarTugas: Tugas[]
): void {
  let waktuTunggu = 0; // Variabel akumulator

  for (const tugas of daftarTugas) {
    // Destructuring + rest operator: pisahkan durasiMs dari properti lainnya
    const { durasiMs, ...info } = tugas;

    // Tambahkan durasiMs ke waktuTunggu
    waktuTunggu += durasiMs;

    // Simpan nilai waktuTunggu saat ini, biar ngga ikut berubah
    const waktuSelesai = waktuTunggu;

    // Jadwalkan detail tugas menggunakan setTimeout pada jeda waktuSelesai
    setTimeout(() => {
      console.log(
        `Tugas selesai pada ${waktuSelesai}ms -> ID: ${info.id}, Nama: ${info.nama}`
      );
    }, waktuSelesai);
  }

  // Setelah semua tugas selesai, panggil callback selesai
  setTimeout(() => {
    saatSelesaiSemua(waktuTunggu);
  }, waktuTunggu);
}