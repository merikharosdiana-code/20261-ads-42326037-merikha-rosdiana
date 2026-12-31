// Named Export
export const tambah = (angka1: number, angka2: number): number =>
  angka1 + angka2;

export const kurang = (angka1: number, angka2: number): number =>
  angka1 - angka2;

export const bagi = (angka1: number, angka2: number): number =>
  angka1 / angka2;

export const kali = (angka1: number, angka2: number): number =>
  angka1 * angka2;

// Default Export
const modulo = (angka1: number, angka2: number): number =>
  angka1 % angka2;

export default modulo;