export type Pasien = {
  nomor: number;
  nama: string;
  poli: string;
};

// export default
export default function mulaiPanggilAntrean(
  daftarPasien: Pasien[],
  intervalMs: number,
  saatDipanggil: (pasien: Pasien, sisa: number) => void,
  saatHabis: () => void
): void {
  // Salin daftarPasien pakai spread operator agar larik asli tidak ikut termutasi
  const salinan = [...daftarPasien];

  // Gunakan setInterval setiap intervalMs
  const idInterval = setInterval(() => {
    // Selama salinan.length > 0, ambil pasien pada indeks ke-0
    if (salinan.length > 0) {
      // Hapus dengan splice(0, 1) -> splice mengembalikan array, ambil [0]
      const pasien = salinan.splice(0, 1)[0];

      // Panggil callback saatDipanggil
      saatDipanggil(pasien, salinan.length);

      // Jika sudah kosong, hentikan interval dan panggil saatHabis
      if (salinan.length === 0) {
        clearInterval(idInterval);
        saatHabis();
      }
    }
  }, intervalMs);
}