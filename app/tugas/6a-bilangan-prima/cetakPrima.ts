import { cekPrima } from "./prima";

export function cetakDeretPrima(batas: number) {
  let hasil: number[] = [];
  let i = 2;
  while (i < batas) {
    if (cekPrima(i)) {
      hasil.push(i);
    }
    i = i + 1;
  }
  return hasil;
}