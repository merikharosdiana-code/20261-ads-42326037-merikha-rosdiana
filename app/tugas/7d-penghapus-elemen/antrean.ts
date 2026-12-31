export function hapusDariAntrean(daftar: string[], indeks: number): string[] {
  const indeksValid: boolean = indeks >= 0 && indeks < daftar.length;

  if (indeksValid) {
    daftar.splice(indeks, 1);
  } else {
    console.log("Indeks tidak ditemukan.");
  }
  return daftar;
}