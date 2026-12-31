import buatPenerapDiskon from "./diskon";

export default function Page() {
  const produk = { nama: "Kopi", harga: 10000 };

  // Buat dua fungsi diskon berbeda
  const diskon10 = buatPenerapDiskon(10);
  const diskon25 = buatPenerapDiskon(25);

  // Uji keduanya pada 1 objek produk
  const hasilDiskon10 = diskon10(produk);
  const hasilDiskon25 = diskon25(produk);

  console.log(`Harga produk: ${produk.harga.toLocaleString("id-ID")}`);
  console.log(`Diskon 10%: ${hasilDiskon10.harga.toLocaleString("id-ID")}`);
  console.log(`Diskon 25%: ${hasilDiskon25.harga.toLocaleString("id-ID")}`);

  // Bukti imutabilitas - objek asli tidak berubah
  console.log("Objek asli:", produk);
  console.log("Objek hasil diskon:", hasilDiskon10, hasilDiskon25);

  return <h1>Cek output pada konsol</h1>;
}