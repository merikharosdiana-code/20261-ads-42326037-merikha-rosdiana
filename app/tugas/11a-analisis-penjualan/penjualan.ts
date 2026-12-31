type Transaksi = { produk: string; harga: number; kuantitas: number };

// 1. Statement function
export function hitungTotalOmzet(transaksi: Transaksi[]): number {
  let total = 0;
  for (const item of transaksi) {
    total = total + item.harga * item.kuantitas;
  }
  return total;
}

// 2. Function expression
export const cariTransaksiTerbesar = function (transaksi: Transaksi[]): Transaksi {
  let terbesar = transaksi[0];
  for (let i = 1; i < transaksi.length; i++) {
    if (transaksi[i].harga * transaksi[i].kuantitas > terbesar.harga * terbesar.kuantitas) {
      terbesar = transaksi[i];
    } else {
      // tetap yang lama, tidak perlu diubah
    }
  }
  return terbesar;
};

// 3. Arrow function
export const hitungTransaksiGrosir = (transaksi: Transaksi[]): number => {
  let jumlah = 0;
  for (const item of transaksi) {
    if (item.kuantitas >= 5) {
      jumlah++;
    }
  }
  return jumlah;
};