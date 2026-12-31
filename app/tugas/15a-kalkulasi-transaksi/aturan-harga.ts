export type Pelanggan = { nama: string; isMember: boolean };
export type Transaksi = { id: string; pelanggan: Pelanggan; total: number };

// HOF 1: Diskon hanya untuk member
export function buatAturanDiskonMember(persen: number) {
  return (trx: Transaksi): Transaksi => {
    if (trx.pelanggan.isMember === true) {
      const diskon = (trx.total * persen) / 100;
      // Kembalikan salinan objek dengan spread
      return {
        ...trx,
        pelanggan: { ...trx.pelanggan },
        total: trx.total - diskon,
      };
    }
    // Jika false, kembalikan salinan tanpa perubahan harga
    return {
      ...trx,
      pelanggan: { ...trx.pelanggan },
    };
  };
}

// HOF 2: Pajak untuk semua transaksi
export function buatAturanPajak(persen: number) {
  return (trx: Transaksi): Transaksi => {
    const pajak = (trx.total * persen) / 100;
    return {
      ...trx,
      pelanggan: { ...trx.pelanggan },
      total: trx.total + pajak,
    };
  };
}