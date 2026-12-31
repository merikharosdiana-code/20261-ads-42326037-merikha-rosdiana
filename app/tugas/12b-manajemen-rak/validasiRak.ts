type SelRak = { kode: string; isi: string; terisi: boolean };

export default function cekKoordinatValid(
  denah: SelRak[][],
  baris: number,
  kolom: number
): boolean {
  return baris >= 0 && baris < denah.length && kolom >= 0 && kolom < denah[0].length;
}