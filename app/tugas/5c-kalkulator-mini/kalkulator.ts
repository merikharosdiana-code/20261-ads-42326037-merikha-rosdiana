// 1. arrow function
export const tambah = (a: number, b: number) => a + b;

// 2. function expression
export const kurang = function (a: number, b: number) {
  return a - b;
};

// 3. function statement
export function kali(a: number, b: number) {
  return a * b;
}

// 4. function statement + if/else
export function bagi(a: number, b: number) {
  if (b === 0) {
    return "Error: Tidak bisa dibagi dengan 0";
  } else {
    return a / b;
  }
}