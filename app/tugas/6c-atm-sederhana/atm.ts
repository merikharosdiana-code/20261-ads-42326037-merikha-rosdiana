export function cekSaldo(saldo: number) {
  return `Saldo Anda: ${saldo}`;
}

export function setorTunai(saldo: number, jumlah: number) {
  return saldo + jumlah;
}

export function tarikTunai(saldo: number, jumlah: number) {
  if (jumlah > saldo) {
    return saldo; // gagal, saldo tidak berubah
  } else {
    return saldo - jumlah;
  }
}