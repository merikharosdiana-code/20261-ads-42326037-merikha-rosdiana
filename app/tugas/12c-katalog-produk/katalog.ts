import cariIndeksKode from "./pencarianProduk";

type Produk = { kode: string; nama: string; stok: number };

export function gabungKatalog(katalogA: Produk[], katalogB: Produk[]): Produk[] {
  const gabungan: Produk[] = [...katalogA, ...katalogB];
  const hasil: Produk[] = [];

  for (const produk of gabungan) {
    const indeks = cariIndeksKode(hasil, produk.kode);
    if (indeks === -1) {
      // Belum ada, tambahkan salinannya (tanpa mutasi objek asal)
      hasil.push({ ...produk });
    } else {
      // Sudah ada, akumulasi stoknya tanpa mutasi objek asal
      hasil[indeks] = {
        ...hasil[indeks],
        stok: hasil[indeks].stok + produk.stok,
      };
    }
  }
  return hasil;
}

export function buatSorotan(katalog: Produk[]): string {
  if (katalog.length === 0) {
    return "Katalog kosong";
  } else if (katalog.length === 1) {
    const { nama, ...sisa } = katalog[0];
    console.log("Sisa properti:", sisa); // contoh pemakaian rest operator
    return `Produk unggulan: ${nama}`;
  } else {
    const [produk1, produk2, ...sisaKatalog] = katalog;
    const { nama: nama1 } = produk1;
    const { nama: nama2 } = produk2;

    if (sisaKatalog.length === 0) {
      return `Produk unggulan: ${nama1}, ${nama2}`;
    } else {
      return `Produk unggulan: ${nama1}, ${nama2}, dan ${sisaKatalog.length} produk lainnya`;
    }
  }
}