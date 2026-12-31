// Tipe produk biar gak ngetik ulang
export type Produk = {
  nama: string;
  kategori: string;
  harga: number;
};

// HOF 1: Saring produk pakai callback kriteria + for...of + Array.push
export function saringProduk(
  daftar: Produk[],
  kriteria: (item: Produk) => boolean
): Produk[] {
  const hasil: Produk[] = [];

  for (const item of daftar) {
    if (kriteria(item) === true) {
      hasil.push(item);
    }
  }

  return hasil;
}

// HOF 2: Ubah semua produk pakai callback pengubah + for...of
export function ubahSemuaProduk(
  daftar: Produk[],
  pengubah: (item: Produk) => Produk
): Produk[] {
  const hasil: Produk[] = [];

  for (const item of daftar) {
    hasil.push(pengubah(item));
  }

  return hasil;
}