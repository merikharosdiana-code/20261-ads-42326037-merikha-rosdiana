import { cekDimensiSama } from "./validasi-matriks";

export function jumlahkanMatriks(matriksA: number[][], matriksB: number[][]): number[][] {
  if (!cekDimensiSama(matriksA, matriksB)) {
    console.log("Error: Dimensi kedua matriks tidak sama, tidak bisa dijumlahkan!");
    return [];
  }

  const hasil: number[][] = [];
  for (let baris = 0; baris < matriksA.length; baris++) {
    hasil[baris] = [];
    for (let kolom = 0; kolom < matriksA[baris].length; kolom++) {
      hasil[baris][kolom] = matriksA[baris][kolom] + matriksB[baris][kolom];
    }
  }
  return hasil;
}

export function cetakMatriks(matriks: number[][]): void {
  for (let baris = 0; baris < matriks.length; baris++) {
    console.log(matriks[baris]);
  }
}