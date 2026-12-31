import { kirimNotifikasi } from "./notifikasi";

export default function Page() {
  const pelanggan = {
    nama: "Yusuf",
    email: "yusuf@email.com",
  };

  // Callback 1: format pesan selamat datang
  kirimNotifikasi(pelanggan, (nama) => {
    console.log(`Selamat datang, ${nama}! Terima kasih telah mendaftar.`);
  });

  // Callback 2: format pesan pengingat tagihan
  kirimNotifikasi(pelanggan, (nama) => {
    console.log(`Halo ${nama}, tagihan bulan ini akan jatuh tempo besok.`);
  });

  return <h1>Cek output pada konsol</h1>;
}