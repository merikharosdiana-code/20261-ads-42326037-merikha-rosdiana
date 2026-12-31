export function mulaiHitungMundur(waktuAwal: number) {
  let waktu = waktuAwal;
  const list: number[] = [];

  do {
    list.push(waktu);
    waktu = waktu - 1;
  } while (waktu >= 1);

  let pesan = "";
  if (list.length > 0) {
    pesan = "Sistem Dijalankan!";
  } else {
    pesan = "Sistem Gagal Dijalankan!";
  }

  return { list, pesan };
}