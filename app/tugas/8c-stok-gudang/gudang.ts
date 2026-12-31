export let namaBarang: string[] = [];
export let stokBarang: number[] = [];

export function tambahBarang(nama: string, stok: number): void {
  namaBarang.push(nama);
  stokBarang.push(stok);
}

export function ubahStok(nama: string, perubahan: number): void {
  for (let i = 0; i < namaBarang.length; i++) {
    if (namaBarang[i] === nama) {
      stokBarang[i] += perubahan;
      if (stokBarang[i] < 0) {
        stokBarang[i] = 0;
      }
    } else {
      // bukan barang yang dicari, lanjut
    }
  }
}

export function bersihkanStokHabis(): void {
  for (let i = stokBarang.length - 1; i >= 0; i--) {
    if (stokBarang[i] === 0) {
      namaBarang.splice(i, 1);
      stokBarang.splice(i, 1);
    }
  }
}

export function tampilkanStokGudang(): void {
  for (let i = 0; i < namaBarang.length; i++) {
    console.log(`${i + 1}. ${namaBarang[i]}, jumlah stok ${stokBarang[i]}`);
  }
}