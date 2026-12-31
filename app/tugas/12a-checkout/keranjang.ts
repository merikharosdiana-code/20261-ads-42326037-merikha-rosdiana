import { hitungSubtotal, hitungDiskon } from "./kalkulasi";

type Item = { nama: string; harga: number; qty: number };
type Pesanan = {
  idPesanan: string;
  pelanggan: { nama: string; isMember: boolean };
  items: Item[];
};
type Struk = {
  idPesanan: string;
  namaPelanggan: string;
  totalAwal: number;
  diskon: number;
  totalBayar: number;
};

export function tambahItem(pesanan: Pesanan, itemBaru: Item): Pesanan {
  return {
    ...pesanan,
    items: [...pesanan.items, itemBaru],
  };
}

export function buatStruk(pesanan: Pesanan): Struk {
  let totalAwal = 0;
  for (const item of pesanan.items) {
    totalAwal += hitungSubtotal(item);
  }

  const diskon = hitungDiskon(totalAwal, pesanan.pelanggan.isMember);
  const { idPesanan, pelanggan } = pesanan;

  return {
    idPesanan,
    namaPelanggan: pelanggan.nama,
    totalAwal,
    diskon,
    totalBayar: totalAwal - diskon,
  };
}