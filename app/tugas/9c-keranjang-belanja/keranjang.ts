import apakahAda from "./pencarian";

export function hapusDuplikat(daftar: string[]): string[] {
  let hasil: string[] = [];

  for (let i = 0; i < daftar.length; i++) {
    if (!apakahAda(hasil, daftar[i])) {
      hasil = [...hasil, daftar[i]];
    }
  }

  return hasil;
}

export function buatRingkasan(daftar: string[]): string {
  if (daftar.length < 2) {
    if (daftar.length === 1) {
      return `Item utama: ${daftar[0]}`;
    } else {
      return "Keranjang kosong";
    }
  }

  const [item1, item2, ...sisa] = daftar;
  return `Item utama: ${item1}, ${item2}, dan ${sisa.length} item lainnya`;
}