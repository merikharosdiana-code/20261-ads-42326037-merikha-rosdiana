// 1. Statement function
export function hitungRataRata(nilai: number[]): number {
  let total = 0;
  for (const n of nilai) {
    total += n;
  }
  return total / nilai.length;
}

// 2. Expression function
export const cariNilaiTertinggi = function (nilai: number[]): number {
  let tertinggi = nilai[0];
  for (const n of nilai) {
    if (n > tertinggi) {
      tertinggi = n;
    } else {
      // tetap tertinggi yang lama
    }
  }
  return tertinggi;
};

// 3. Arrow function
export const hitungJumlahLulus = (nilai: number[], batasLulus: number): number => {
  let jumlah = 0;
  for (const n of nilai) {
    if (n >= batasLulus) {
      jumlah++;
    }
  }
  return jumlah;
};