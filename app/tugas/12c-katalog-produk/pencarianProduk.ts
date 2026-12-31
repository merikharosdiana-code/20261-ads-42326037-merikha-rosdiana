type Produk = { kode: string; nama: string; stok: number };

export default function cariIndeksKode(katalog: Produk[], kodeTarget: string): number {
  let i = 0;
  while (i < katalog.length) {
    if (katalog[i].kode === kodeTarget) {
      return i;
    }
    i++;
  }
  return -1;
}