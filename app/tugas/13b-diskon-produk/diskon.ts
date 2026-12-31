// HOF + export default
export default function buatPenerapDiskon(persen: number) {
  // Mengembalikan fungsi baru
  return (produk: { nama: string; harga: number }): { nama: string; harga: number } => {
    // Hitung harga setelah diskon
    const hargaDiskon = produk.harga - (produk.harga * persen) / 100;

    // Kembalikan objek baru dengan spread operator (imutable)
    return {
      ...produk,
      harga: hargaDiskon,
    };
  };
}