// Import kedua fungsi, satu pakai alias import
import { saringProduk, ubahSemuaProduk as ubahHarga } from "./katalog-utils";

export default function Page() {
  const katalog = [
    { nama: "Laptop", kategori: "Elektronik", harga: 8000000 },
    { nama: "Kulkas", kategori: "Elektronik", harga: 5000000 },
    { nama: "Meja Kayu", kategori: "Furniture", harga: 1500000 },
  ];

  // 1. Saring berdasarkan kategori
  const katalogElektronik = saringProduk(
    katalog,
    (item) => item.kategori === "Elektronik"
  );

  // 2. Ubah harga secara imutabel pakai spread operator
  const katalogElektronikPromo = ubahHarga(katalogElektronik, (item) => ({
    ...item,
    harga: item.harga - (item.harga * 10) / 100, // Diskon 10%
  }));

  console.log("Katalog Asli:", katalog);
  console.log("Hasil Saringan:", katalogElektronik);
  console.log("Setelah Promo:", katalogElektronikPromo);

  return <h1>Cek output pada konsol</h1>;
}