import { tampilkanDenah, pesanKursi, hitungSisaKursi, kursi } from "./bioskop";

export function jalankanKasir() {
  pesanKursi(0, 0);
  pesanKursi(0, 2);
  pesanKursi(0, 0); // sudah terisi X
  pesanKursi(5, 5); // di luar batas
  pesanKursi(1, 2);

  console.log("Denah akhir:");
  tampilkanDenah();
  console.log(kursi);
  console.log("Sisa kursi:", hitungSisaKursi());

  return kursi;
}