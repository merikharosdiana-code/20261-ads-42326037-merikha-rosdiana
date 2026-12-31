export function tambahAnggota(
  daftar: { nama: string; peran: string }[],
  anggotaBaru: { nama: string; peran: string }
): number {
  daftar.push(anggotaBaru);
  return daftar.length;
}