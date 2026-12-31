"use client";
import { jumlahkanMatriks, cetakMatriks } from "./operasi-matriks";

export default function Page() {
  // Skenario 1: Dimensi sama 2x3
  const matriksA = [[1, 2, 3], [4, 5, 6]];
  const matriksB = [[7, 8, 9], [10, 11, 12]];
  console.log("Hasil 2x3:");
  cetakMatriks(jumlahkanMatriks(matriksA, matriksB));

  // Skenario 2: Dimensi beda
  const matriksC = [[1, 2], [3, 4]];
  const matriksD = [[1, 2, 3], [4, 5, 6]];
  console.log("Hasil dimensi beda:");
  cetakMatriks(jumlahkanMatriks(matriksC, matriksD));

  return <h1>Cek hasil di Console (F12)</h1>;
}