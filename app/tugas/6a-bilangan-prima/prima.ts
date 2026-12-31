export function cekPrima(n: number) {
  if (n < 2) return false;
  let i = 2;
  while (i <= n - 1) {
    if (n % i === 0) {
      return false;
    }
    i = i + 1;
  }
  return true;
}