// Function expression + named export + rest parameter
export const hitungRataRata = (
  namaMhs: string,
  ...nilai: number[]
): { nama: string; jumlahNilai: number; rataRata: number } => {
  let jumlah = 0;

  // Hitung jumlahNilai dengan for...of
  for (const n of nilai) {
    jumlah += n;
  }

  // Hitung rata-rata, gunakan if/else agar jika nilai.length === 0, rataRata = 0
  let rataRata: number;
  if (nilai.length === 0) {
    rataRata = 0;
  } else {
    rataRata = jumlah / nilai.length;
  }

  return {
    nama: namaMhs,
    jumlahNilai: nilai.length,
    rataRata: rataRata,
  };
};