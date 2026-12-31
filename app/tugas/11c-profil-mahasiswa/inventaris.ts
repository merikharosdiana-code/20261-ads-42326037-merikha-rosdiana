type Produk = { kode: string; nama: string; stok: number };

export let gudang: Produk[] = [];

export function tambahProduk(kode: string, nama: string, stok: number): void {
  gudang.push({ kode, nama, stok });
}

export function ubahStok(kode: string, perubahan: number): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].kode === kode) {
      const stokBaru = gudang[i].stok + perubahan;
      if (stokBaru < 0) {
        console.log(`Gagal! Stok ${gudang[i].nama} tidak boleh negatif. Stok tetap ${gudang[i].stok}`);
      } else {
        gudang[i].stok = stokBaru;
        console.log(`Stok ${gudang[i].nama} diubah jadi ${gudang[i].stok}`);
      }
      break;
    }
  }
}

export function hapusProdukHabis(): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].stok === 0) {
      console.log(`Menghapus ${gudang[i].nama} karena stok habis`);
      gudang.splice(i, 1);
      i--; // penyesuaian indeks agar tidak ada elemen yang terlewati
    }
  }
}