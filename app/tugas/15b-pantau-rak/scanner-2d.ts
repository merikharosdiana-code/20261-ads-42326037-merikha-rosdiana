export type Sel = { kode: string; barang: string; stok: number };

// export default HOF
export default function telusuriDenah(
  denah: Sel[][],
  aksi: (sel: Sel, baris: number, kolom: number) => void
): void {
  // Perulangan while bersarang
  let baris = 0;
  while (baris < denah.length) {
    let kolom = 0;
    while (kolom < denah[baris].length) {
      aksi(denah[baris][kolom], baris, kolom);
      kolom++;
    }
    baris++;
  }
}