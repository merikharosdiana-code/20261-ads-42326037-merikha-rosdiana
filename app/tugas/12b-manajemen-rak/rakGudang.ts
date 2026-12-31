import cekKoordinatValid from "./validasiRak";

type SelRak = { kode: string; isi: string; terisi: boolean };

const denahRak: SelRak[][] = [
  [
    { kode: "A1", isi: "", terisi: false },
    { kode: "A2", isi: "", terisi: false },
    { kode: "A3", isi: "", terisi: false },
  ],
  [
    { kode: "B1", isi: "", terisi: false },
    { kode: "B2", isi: "", terisi: false },
    { kode: "B3", isi: "", terisi: false },
  ],
];

export function simpanBarang(baris: number, kolom: number, namaBarang: string): boolean {
  if (!cekKoordinatValid(denahRak, baris, kolom)) {
    return false;
  }
  if (!denahRak[baris][kolom].terisi) {
    denahRak[baris][kolom] = {
      ...denahRak[baris][kolom],
      isi: namaBarang,
      terisi: true,
    };
    return true;
  } else {
    return false;
  }
}

export function cariBarang(targetNama: string): string {
  let baris = 0;
  while (baris < denahRak.length) {
    let kolom = 0;
    while (kolom < denahRak[baris].length) {
      if (denahRak[baris][kolom].isi === targetNama) {
        return `Ditemukan di [${baris}][${kolom}] - Kode ${denahRak[baris][kolom].kode}`;
      }
      kolom++;
    }
    baris++;
  }
  return "Barang tidak ditemukan";
}

export function hitungSlotKosong(): number {
  let kosong = 0;
  for (let baris = 0; baris < denahRak.length; baris++) {
    for (let kolom = 0; kolom < denahRak[baris].length; kolom++) {
      if (denahRak[baris][kolom].terisi === false) {
        kosong++;
      }
    }
  }
  return kosong;
}

// Biar bisa dilihat denahnya di page.tsx
export function getDenahRak() {
  return denahRak;
}