export let kursi: string[][] = [
  ["O", "O", "O", "O"],
  ["O", "O", "O", "O"],
  ["O", "O", "O", "O"],
];

export function tampilkanDenah(): void {
  for (let i = 0; i < kursi.length; i++) {
    console.log(kursi[i]);
  }
}

export function pesanKursi(baris: number, kolom: number): boolean {
  if (baris < 0 || baris >= kursi.length || kolom < 0 || kolom >= kursi[0].length) {
    console.log("Error: Koordinat di luar batas");
    return false;
  } else if (kursi[baris][kolom] === "X") {
    console.log("Error: Kursi sudah terisi");
    return false;
  } else {
    kursi[baris][kolom] = "X";
    return true;
  }
}

export function hitungSisaKursi(): number {
  let sisa = 0;
  for (let i = 0; i < kursi.length; i++) {
    for (let j = 0; j < kursi[i].length; j++) {
      if (kursi[i][j] === "O") sisa++;
    }
  }
  return sisa;
}