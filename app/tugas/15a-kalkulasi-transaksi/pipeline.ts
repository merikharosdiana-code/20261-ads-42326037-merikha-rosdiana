import type { Transaksi } from "./aturan-harga";

// export default
export default function jalankanPipeline(
  transaksiAwal: Transaksi,
  ...tahapan: ((trx: Transaksi) => Transaksi)[]
): Transaksi {
  let hasil = transaksiAwal;

  // Hasil satu tahap menjadi input tahap berikutnya
  for (const tahap of tahapan) {
    hasil = tahap(hasil);
  }

  return hasil;
}