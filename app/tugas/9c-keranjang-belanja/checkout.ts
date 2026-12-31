import { hapusDuplikat as bersihkan, buatRingkasan } from "./keranjang";

export function jalankanCheckout() {
  const belanja1 = ["Buku", "Pena", "Penggaris", "Buku"];
  const belanja2 = ["Pena", "Tas", "Sepatu", "Topi"];

  const gabungan = [...belanja1, ...belanja2];
  const bersih = bersihkan(gabungan);
  const ringkasan = buatRingkasan(bersih);

  console.log(bersih);
  console.log(ringkasan);

  return ringkasan;
}