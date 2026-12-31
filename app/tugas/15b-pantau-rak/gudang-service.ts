import telusuriDenah, { type Sel } from "./scanner-2d";

export type SelMenipis = { sel: Sel; baris: number; kolom: number };

// Fungsi 1: Kumpulkan sel dengan stok <= batasMinimal
export function cariStokMinimal(denah: Sel[][], batasMinimal: number): SelMenipis[] {
  const hasil: SelMenipis[] = [];

  telusuriDenah(denah, (sel, baris, kolom) => {
    if (sel.stok <= batasMinimal) {
      hasil.push({ sel, baris, kolom });
    }
  });

  return hasil;
}

// Fungsi 2: Pantau berkala pakai setInterval
export function pantauGudangBerkala(
  denah: Sel[][],
  batasMinimal: number,
  intervalMs: number,
  onLaporan: (daftarMenipis: SelMenipis[], cekKe: number) => void
): void {
  let cekKe = 0;

  const idInterval = setInterval(() => {
    cekKe++;

    const daftarMenipis = cariStokMinimal(denah, batasMinimal);
    onLaporan(daftarMenipis, cekKe);

    // Hentikan setelah 3 kali pengecekan
    if (cekKe >= 3) {
      clearInterval(idInterval);
      console.log("Pemantauan gudang selesai.");
    }
  }, intervalMs);
}