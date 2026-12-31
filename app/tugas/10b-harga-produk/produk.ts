const ubahHarga = (produk: { nama: string; harga: number; stok: number }, hargaBaru: number) => {
  return {
    ...produk,
    harga: hargaBaru,
  };
};

export default ubahHarga;